package com.pagepulse.model;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
@Schema(description = "Error response returned when audit fails")
public class AuditError {

    @Schema(description = "Always false for error responses", example = "false")
    private boolean success;

    @Schema(description = "Human-readable error message", example = "Invalid or unreachable URL: 'bad-url'")
    private String error;
}
