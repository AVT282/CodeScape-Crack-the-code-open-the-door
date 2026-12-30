package com.codescape;

import com.codescape.execution.DockerJavaExecutionService;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class DockerJavaExecutionServiceTest {

    private final DockerJavaExecutionService service = new DockerJavaExecutionService();

    @Test
    void blocksNetworkAndFilesystemImports() {
        assertFalse(service.isSecurityAllowed("import java.io.File; public class Solution {}"));
        assertFalse(service.isSecurityAllowed("import java.net.Socket; public class Solution {}"));
        assertFalse(service.isSecurityAllowed("Runtime.getRuntime().exec(\"ls\");"));
        assertFalse(service.isSecurityAllowed("System.exit(0);"));
    }

    @Test
    void allowsSafeAlgorithmicJavaCode() {
        String safe = """
                import java.util.HashMap;
                public class Solution {
                  public static int add(int a, int b) {
                    return a + b;
                  }
                }
                """;
        assertTrue(service.isSecurityAllowed(safe));
    }
}
