package com.pagepulse.model;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
@Schema(description = "Full audit report for a given URL")
public class AuditReport {

    @Schema(description = "Final URL after redirects", example = "https://example.com")
    private String url;

    @Schema(description = "HTTP status code returned by the page", example = "200")
    private int httpStatus;

    @Schema(description = "Total response time in milliseconds", example = "312.5")
    private double responseTimeMs;

    @Schema(description = "Content of the <title> tag", example = "Example Domain")
    private String pageTitle;

    @Schema(description = "Content of the meta description tag", example = "An example page")
    private String metaDescription;

    @Schema(description = "Number of <h1> tags found on the page", example = "1")
    private int h1Count;

    @Schema(description = "Number of <img> tags missing or having empty alt attributes", example = "3")
    private int imagesMissingAlt;

    @Schema(description = "Approximate visible word count", example = "487")
    private int wordCount;

    @Schema(description = "Content-Type header from the response", example = "text/html; charset=UTF-8")
    private String contentType;
}
