package com.pagepulse.model;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
@Schema(description = "Request payload for website audit")
public class AuditRequest {

    @NotBlank(message = "'url' must be a non-empty string.")
    @Schema(
        description = "The URL to audit. Scheme (https://) is added automatically if omitted.",
        example = "https://example.com",
        requiredMode = Schema.RequiredMode.REQUIRED
    )
    private String url;
}
