package com.codescape.execution;

import com.codescape.dto.CompileErrorDto;
import com.codescape.dto.ExecuteResponse;
import com.codescape.dto.TestCaseResultDto;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.concurrent.TimeUnit;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Isolated Java compiler and runner using ephemeral Docker containers with strict
 * network (--network=none), memory (--memory=256m), CPU (--cpus=0.5), and timeout limits.
 * Never executes untrusted player code inside the Spring Boot JVM process.
 */
@Service
public class DockerJavaExecutionService implements CodeExecutionService {

    private static final List<Pattern> RESTRICTED_PATTERNS = List.of(
            Pattern.compile("\\bjava\\.io\\b"),
            Pattern.compile("\\bjava\\.nio\\b"),
            Pattern.compile("\\bjava\\.net\\b"),
            Pattern.compile("\\bProcessBuilder\\b"),
            Pattern.compile("\\bRuntime\\.getRuntime\\b"),
            Pattern.compile("\\bSystem\\.exit\\b"),
            Pattern.compile("\\bSocket\\b"),
            Pattern.compile("\\bHttpClient\\b")
    );

    private static final Pattern JAVAC_ERR = Pattern.compile("^.*?:(\\d+):\\s*error:\\s*(.+)$");

    @Value("${codescape.sandbox.docker-enabled:true}")
    private boolean dockerEnabled;

    @Value("${codescape.sandbox.docker-image:eclipse-temurin:17-jdk-alpine}")
    private String dockerImage;

    @Value("${codescape.sandbox.timeout-seconds:5}")
    private int timeoutSeconds;

    @Value("${codescape.sandbox.memory-limit:256m}")
    private String memoryLimit;

    @Value("${codescape.sandbox.cpu-limit:0.5}")
    private String cpuLimit;

    @Override
    public boolean isSecurityAllowed(String playerCode) {
        if (playerCode == null) return false;
        for (Pattern p : RESTRICTED_PATTERNS) {
            if (p.matcher(playerCode).find()) {
                return false;
            }
        }
        return true;
    }

    @Override
    public ExecuteResponse executeJava(String playerCode, String className, List<TestSpec> tests) {
        long start = System.currentTimeMillis();
        if (!isSecurityAllowed(playerCode)) {
            return new ExecuteResponse(
                    false,
                    List.of(new CompileErrorDto(1, 1, "SecurityException: Network, filesystem, and process APIs are blocked.")),
                    null,
                    "",
                    List.of(),
                    false,
                    System.currentTimeMillis() - start,
                    true
            );
        }

        Path tempDir = null;
        try {
            tempDir = Files.createTempDirectory("codescape-sandbox-");
            Path sourceFile = tempDir.resolve(className + ".java");
            Files.writeString(sourceFile, playerCode, StandardCharsets.UTF_8);

            // Strip 'public' on non-primary classes if needed and write isolated TestHarness.java
            String harnessSource = buildHarnessSource(tests);
            Files.writeString(tempDir.resolve("TestHarness.java"), harnessSource, StandardCharsets.UTF_8);

            List<String> cmd = buildSandboxedCommand(tempDir, className);
            ProcessBuilder pb = new ProcessBuilder(cmd);
            pb.redirectErrorStream(false);
            Process proc = pb.start();

            boolean finished = proc.waitFor(timeoutSeconds, TimeUnit.SECONDS);
            if (!finished) {
                proc.destroyForcibly();
                return new ExecuteResponse(
                        true,
                        List.of(),
                        "TimeoutException: Execution exceeded " + timeoutSeconds + "s limit",
                        "",
                        List.of(),
                        false,
                        System.currentTimeMillis() - start,
                        false
                );
            }

            String stdout = new String(proc.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
            String stderr = new String(proc.getErrorStream().readAllBytes(), StandardCharsets.UTF_8);

            if (proc.exitValue() != 0 && stdout.isBlank()) {
                List<CompileErrorDto> compileErrors = parseJavacErrors(stderr);
                if (!compileErrors.isEmpty()) {
                    return new ExecuteResponse(
                            false,
                            compileErrors,
                            null,
                            "",
                            List.of(),
                            false,
                            System.currentTimeMillis() - start,
                            false
                    );
                }
            }

            List<TestCaseResultDto> results = parseHarnessOutput(stdout, tests);
            boolean allPassed = !results.isEmpty() && results.stream().allMatch(TestCaseResultDto::passed);
            return new ExecuteResponse(
                    true,
                    List.of(),
                    stderr.isBlank() ? null : stderr.trim(),
                    stdout,
                    results,
                    allPassed,
                    Math.max(1L, System.currentTimeMillis() - start),
                    false
            );
        } catch (IOException | InterruptedException e) {
            Thread.currentThread().interrupt();
            return new ExecuteResponse(
                    false,
                    List.of(new CompileErrorDto(1, 1, "Sandbox execution error: " + e.getMessage())),
                    e.getMessage(),
                    "",
                    List.of(),
                    false,
                    System.currentTimeMillis() - start,
                    false
            );
        } finally {
            if (tempDir != null) {
                try (var walk = Files.walk(tempDir)) {
                    walk.sorted(Comparator.reverseOrder()).forEach(p -> {
                        try { Files.deleteIfExists(p); } catch (IOException ignored) {}
                    });
                } catch (IOException ignored) {}
            }
        }
    }

    private List<String> buildSandboxedCommand(Path workDir, String className) {
        String innerCmd = "javac " + className + ".java TestHarness.java && java -Xmx128m TestHarness";
        if (dockerEnabled) {
            return List.of(
                    "docker", "run", "--rm",
                    "--network=none",
                    "--memory=" + memoryLimit,
                    "--cpus=" + cpuLimit,
                    "--pids-limit=32",
                    "--cap-drop=ALL",
                    "--security-opt=no-new-privileges",
                    "-v", workDir.toAbsolutePath() + ":/work:rw",
                    "-w", "/work",
                    dockerImage,
                    "sh", "-c", innerCmd
            );
        }
        return List.of("sh", "-c", "cd '" + workDir.toAbsolutePath() + "' && " + innerCmd);
    }

    private String buildHarnessSource(List<TestSpec> tests) {
        StringBuilder sb = new StringBuilder();
        sb.append("public class TestHarness {\n");
        sb.append("  public static void main(String[] args) {\n");
        for (TestSpec t : tests) {
            sb.append("    try {\n");
            sb.append("      String actual = String.valueOf(").append(t.javaHarnessInvocation()).append(");\n");
            sb.append("      System.out.println(\"CASE::").append(t.id()).append("::\" + actual);\n");
            sb.append("    } catch (Throwable e) {\n");
            sb.append("      System.out.println(\"ERR::").append(t.id()).append("::\" + e.getClass().getSimpleName() + \": \" + e.getMessage());\n");
            sb.append("    }\n");
        }
        sb.append("  }\n}\n");
        return sb.toString();
    }

    private List<CompileErrorDto> parseJavacErrors(String stderr) {
        List<CompileErrorDto> list = new ArrayList<>();
        for (String line : stderr.split("\\R")) {
            Matcher m = JAVAC_ERR.matcher(line);
            if (m.find()) {
                list.add(new CompileErrorDto(Integer.parseInt(m.group(1)), 1, m.group(2).trim()));
            }
        }
        if (list.isEmpty() && !stderr.isBlank()) {
            list.add(new CompileErrorDto(1, 1, stderr.trim()));
        }
        return list;
    }

    private List<TestCaseResultDto> parseHarnessOutput(String stdout, List<TestSpec> tests) {
        List<TestCaseResultDto> results = new ArrayList<>();
        for (TestSpec spec : tests) {
            String actual = null;
            String err = null;
            for (String line : stdout.split("\\R")) {
                if (line.startsWith("CASE::" + spec.id() + "::")) {
                    actual = line.substring(("CASE::" + spec.id() + "::").length());
                } else if (line.startsWith("ERR::" + spec.id() + "::")) {
                    err = line.substring(("ERR::" + spec.id() + "::").length());
                }
            }
            boolean passed = err == null && spec.expectedOutput().equals(actual);
            results.add(new TestCaseResultDto(
                    spec.id(),
                    spec.label(),
                    passed,
                    spec.javaHarnessInvocation(),
                    spec.expectedOutput(),
                    actual == null ? (err != null ? "Error" : "No output") : actual,
                    err
            ));
        }
        return results;
    }
}
