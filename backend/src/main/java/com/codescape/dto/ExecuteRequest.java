package com.codescape.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record ExecuteRequest(
        @NotNull Integer levelId,
        @NotBlank String code,
        Integer timeTakenSec
) {}
