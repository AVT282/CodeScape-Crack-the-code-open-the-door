package com.codescape.execution;

import com.codescape.dto.ExecuteResponse;
import java.util.List;

public interface CodeExecutionService {
    record TestSpec(String id, String label, String javaHarnessInvocation, String expectedOutput) {}

    ExecuteResponse executeJava(String playerCode, String className, List<TestSpec> tests);
    boolean isSecurityAllowed(String playerCode);
}
