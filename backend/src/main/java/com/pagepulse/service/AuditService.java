package com.pagepulse.service;

import com.pagepulse.exception.InvalidURLException;
import com.pagepulse.exception.NonHTMLException;
import com.pagepulse.exception.TimeoutException;
import com.pagepulse.model.AuditReport;
import lombok.extern.slf4j.Slf4j;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.jsoup.select.Elements;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.net.*;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.time.Instant;
import java.util.Arrays;
import java.util.List;

@Slf4j
@Service
public class AuditService {

    @Value("${audit.fetch.timeout-seconds:10}")
    private int timeoutSeconds;

    // Tags whose text content we exclude from word count
    private static final List<String> NOISE_TAGS =
            List.of("script", "style", "noscript", "nav", "footer", "header", "aside");

    // ── Public entry point ────────────────────────────────────────────────────

    public AuditReport audit(String rawUrl) {
        String url = normaliseUrl(rawUrl);

        HttpClient client = HttpClient.newBuilder()
                .followRedirects(HttpClient.Redirect.NORMAL)
                .connectTimeout(Duration.ofSeconds(timeoutSeconds))
                .build();

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(url))
                .timeout(Duration.ofSeconds(timeoutSeconds))
                .header("User-Agent",
                        "Mozilla/5.0 (compatible; PagePulse/1.0; +https://pagepulse.example.com)")
                .header("Accept", "text/html,application/xhtml+xml,*/*;q=0.8")
                .GET()
                .build();

        HttpResponse<String> response;
        Instant start = Instant.now();

        try {
            response = client.send(request, HttpResponse.BodyHandlers.ofString());
        } catch (java.net.http.HttpTimeoutException e) {
            throw new TimeoutException(url);
        } catch (IOException | InterruptedException e) {
            log.error("Failed to fetch {}: {}", url, e.getMessage());
            throw new InvalidURLException(url);
        }

        double elapsedMs = Duration.between(start, Instant.now()).toMillis();

        // Guard: must be HTML
        String contentType = response.headers()
                .firstValue("Content-Type")
                .orElse("");

        if (!contentType.toLowerCase().contains("text/html")) {
            throw new NonHTMLException(contentType);
        }

        // Parse
        Document doc = Jsoup.parse(response.body(), url);

        return AuditReport.builder()
                .url(response.uri().toString())
                .httpStatus(response.statusCode())
                .responseTimeMs(elapsedMs)
                .contentType(contentType)
                .pageTitle(extractTitle(doc))
                .metaDescription(extractMetaDescription(doc))
                .h1Count(countH1(doc))
                .imagesMissingAlt(countImagesMissingAlt(doc))
                .wordCount(countWords(doc))
                .build();
    }

    // ── URL normalisation ─────────────────────────────────────────────────────

    String normaliseUrl(String raw) {
        if (raw == null || raw.isBlank()) {
            throw new InvalidURLException(raw);
        }

        String trimmed = raw.strip();

        // Add scheme if missing
        if (!trimmed.startsWith("http://") && !trimmed.startsWith("https://")) {
            trimmed = "https://" + trimmed;
        }

        try {
            URI uri = new URI(trimmed);

            // Must have a host with at least one dot
            String host = uri.getHost();
            if (host == null || !host.contains(".")) {
                throw new InvalidURLException(raw);
            }

            if (!List.of("http", "https").contains(uri.getScheme())) {
                throw new InvalidURLException(raw);
            }

            return trimmed;

        } catch (URISyntaxException e) {
            throw new InvalidURLException(raw);
        }
    }

    // ── Parsing helpers ───────────────────────────────────────────────────────

    String extractTitle(Document doc) {
        String title = doc.title();
        return (title == null || title.isBlank()) ? null : title.strip();
    }

    String extractMetaDescription(Document doc) {
        Element meta = doc.selectFirst("meta[name~=(?i)description]");
        if (meta == null) return null;
        String content = meta.attr("content");
        return content.isBlank() ? null : content.strip();
    }

    int countH1(Document doc) {
        return doc.select("h1").size();
    }

    int countImagesMissingAlt(Document doc) {
        Elements images = doc.select("img");
        int missing = 0;
        for (Element img : images) {
            String alt = img.attr("alt");
            if (alt == null || alt.isBlank()) {
                missing++;
            }
        }
        return missing;
    }

    int countWords(Document doc) {
        // Clone so we don't mutate the original
        Document clone = doc.clone();

        // Remove noise tags
        NOISE_TAGS.forEach(tag -> clone.select(tag).remove());

        String text = clone.body() != null
                ? clone.body().text()
                : clone.text();

        if (text.isBlank()) return 0;

        String[] words = text.trim().split("\\s+");
        return (int) Arrays.stream(words)
                .filter(w -> !w.isBlank())
                .count();
    }
}
