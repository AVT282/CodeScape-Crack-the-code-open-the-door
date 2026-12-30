package com.codescape.dto;

public record TestCaseResultDto(
        String testId,
        String label,
        boolean passed,
        String inputDisplay,
        String expectedDisplay,
        String actualDisplay,
        String error
) {}
