package com.codescape.dto;

import java.util.List;

public record ExecuteResponse(
        boolean compiled,
        List<CompileErrorDto> compileErrors,
        String runtimeError,
        String stdout,
        List<TestCaseResultDto> testResults,
        boolean allPassed,
        long executionTimeMs,
        boolean securityBlocked
) {}
