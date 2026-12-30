package com.codescape.dto;

public record CompileErrorDto(int line, int column, String message) {}
