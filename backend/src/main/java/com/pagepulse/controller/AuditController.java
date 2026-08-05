package com.pagepulse.controller;

import com.pagepulse.exception.InvalidURLException;
import com.pagepulse.exception.NonHTMLException;
import com.pagepulse.exception.TimeoutException;
import com.pagepulse.model.*;
import com.pagepulse.service.AuditService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.ExampleObject;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@Slf4j
@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class AuditController {

    private final AuditService auditService;

    // ── Health ────────────────────────────────────────────────────────────────

    @Tag(name = "Health")
    @Operation(
        summary = "Health check",
        description = "Returns the current status of the Page Pulse API."
    )
    @io.swagger.v3.oas.annotations.responses.ApiResponse(
        responseCode = "200",
        description = "API is running",
        content = @Content(
            mediaType = MediaType.APPLICATION_JSON_VALUE,
            examples = @ExampleObject(value = """
                { "status": "ok", "service": "Page Pulse API" }
                """)
        )
    )
    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        return ResponseEntity.ok(Map.of(
                "status", "ok",
                "service", "Page Pulse API"
        ));
    }

    // ── Audit ─────────────────────────────────────────────────────────────────

    @Tag(name = "Audit")
    @Operation(
        summary = "Audit a website",
        description = """
            Fetches the given URL and returns a comprehensive health report including:
            - HTTP status code
            - Response time
            - Page title and meta description
            - H1 tag count
            - Images missing alt text
            - Approximate word count
            
            The `https://` scheme is added automatically if omitted.
            """
    )
    @ApiResponses(value = {
        @io.swagger.v3.oas.annotations.responses.ApiResponse(
            responseCode = "200",
            description = "Audit completed successfully",
            content = @Content(
                mediaType = MediaType.APPLICATION_JSON_VALUE,
                schema = @Schema(implementation = AuditReport.class),
                examples = @ExampleObject(name = "Success", value = """
                    {
                      "success": true,
                      "data": {
                        "url": "https://example.com",
                        "httpStatus": 200,
                        "responseTimeMs": 312.5,
                        "pageTitle": "Example Domain",
                        "metaDescription": "An example page description",
                        "h1Count": 1,
                        "imagesMissingAlt": 0,
                        "wordCount": 287,
                        "contentType": "text/html; charset=UTF-8"
                      }
                    }
                    """)
            )
        ),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(
            responseCode = "400",
            description = "Invalid or malformed URL",
            content = @Content(
                mediaType = MediaType.APPLICATION_JSON_VALUE,
                schema = @Schema(implementation = AuditError.class),
                examples = @ExampleObject(value = """
                    { "success": false, "error": "Invalid or unreachable URL: 'bad-url'" }
                    """)
            )
        ),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(
            responseCode = "415",
            description = "Target URL returned non-HTML content",
            content = @Content(
                mediaType = MediaType.APPLICATION_JSON_VALUE,
                examples = @ExampleObject(value = """
                    { "success": false, "error": "Response is not HTML (Content-Type: 'application/pdf')" }
                    """)
            )
        ),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(
            responseCode = "504",
            description = "Request to target URL timed out",
            content = @Content(
                mediaType = MediaType.APPLICATION_JSON_VALUE,
                examples = @ExampleObject(value = """
                    { "success": false, "error": "Request timed out after 10 seconds" }
                    """)
            )
        )
    })
    @PostMapping("/audit")
    public ResponseEntity<?> audit(
            @io.swagger.v3.oas.annotations.parameters.RequestBody(
                description = "URL to audit",
                required = true,
                content = @Content(
                    examples = {
                        @ExampleObject(name = "Example.com",  value = "{\"url\": \"https://example.com\"}"),
                        @ExampleObject(name = "No scheme",    value = "{\"url\": \"github.com\"}"),
                        @ExampleObject(name = "News site",    value = "{\"url\": \"https://bbc.com\"}")
                    }
                )
            )
            @Valid @RequestBody AuditRequest request) {

        log.info("Audit requested for: {}", request.getUrl());
        AuditReport report = auditService.audit(request.getUrl());

        return ResponseEntity.ok(new ApiResponse<>(true, report));
    }

    // ── Exception handlers ────────────────────────────────────────────────────

    @ExceptionHandler(InvalidURLException.class)
    public ResponseEntity<AuditError> handleInvalidURL(InvalidURLException ex) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(new AuditError(false, ex.getMessage()));
    }

    @ExceptionHandler(TimeoutException.class)
    public ResponseEntity<AuditError> handleTimeout(TimeoutException ex) {
        return ResponseEntity.status(HttpStatus.GATEWAY_TIMEOUT)
                .body(new AuditError(false, ex.getMessage()));
    }

    @ExceptionHandler(NonHTMLException.class)
    public ResponseEntity<AuditError> handleNonHTML(NonHTMLException ex) {
        return ResponseEntity.status(HttpStatus.UNSUPPORTED_MEDIA_TYPE)
                .body(new AuditError(false, ex.getMessage()));
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<AuditError> handleValidation(MethodArgumentNotValidException ex) {
        String msg = ex.getBindingResult().getFieldErrors()
                .stream().findFirst()
                .map(FieldError::getDefaultMessage)
                .orElse("Validation failed.");
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(new AuditError(false, msg));
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<AuditError> handleGeneric(Exception ex) {
        log.error("Unexpected error: ", ex);
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(new AuditError(false, "Unexpected error: " + ex.getMessage()));
    }
}
