package com.pagepulse.model;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
@Schema(description = "Successful API response wrapper")
public class ApiResponse<T> {

    @Schema(description = "Always true for success responses", example = "true")
    private boolean success;

    @Schema(description = "The audit report data")
    private T data;
}
