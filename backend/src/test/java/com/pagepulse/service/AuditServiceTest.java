package com.pagepulse.service;

import com.pagepulse.exception.InvalidURLException;
import com.pagepulse.exception.NonHTMLException;
import com.pagepulse.exception.TimeoutException;
import com.pagepulse.model.AuditReport;
import okhttp3.mockwebserver.MockResponse;
import okhttp3.mockwebserver.MockWebServer;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.junit.jupiter.api.*;
import org.springframework.test.util.ReflectionTestUtils;

import java.io.IOException;

import static org.assertj.core.api.Assertions.*;

class AuditServiceTest {

    private AuditService service;
    private MockWebServer mockWebServer;

    // ── Sample HTML fixture ───────────────────────────────────────────────────
    private static final String SAMPLE_HTML = """
        <!DOCTYPE html>
        <html>
          <head>
            <title>Hello World</title>
            <meta name="description" content="A sample page.">
          </head>
          <body>
            <h1>Main Heading</h1>
            <h1>Second Heading</h1>
            <p>One two three four five six seven</p>
            <img src="a.jpg" alt="Good">
            <img src="b.jpg" alt="">
            <img src="c.jpg">
          </body>
        </html>
        """;

    @BeforeEach
    void setUp() throws IOException {
        service = new AuditService();
        ReflectionTestUtils.setField(service, "timeoutSeconds", 5);

        mockWebServer = new MockWebServer();
        mockWebServer.start();
    }

    @AfterEach
    void tearDown() throws IOException {
        mockWebServer.shutdown();
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // normaliseUrl
    // ═══════════════════════════════════════════════════════════════════════════

    @Test
    void normaliseUrl_addsHttpsWhenSchemeMissing() {
        String result = service.normaliseUrl("example.com");
        assertThat(result).isEqualTo("https://example.com");
    }

    @Test
    void normaliseUrl_preservesHttpScheme() {
        String result = service.normaliseUrl("http://example.com");
        assertThat(result).isEqualTo("http://example.com");
    }

    @Test
    void normaliseUrl_stripsWhitespace() {
        String result = service.normaliseUrl("  https://example.com  ");
        assertThat(result).isEqualTo("https://example.com");
    }

    @Test
    void normaliseUrl_throwsOnEmptyString() {
        assertThatThrownBy(() -> service.normaliseUrl(""))
                .isInstanceOf(InvalidURLException.class);
    }

    @Test
    void normaliseUrl_throwsOnDomainWithoutDot() {
        assertThatThrownBy(() -> service.normaliseUrl("https://localhost"))
                .isInstanceOf(InvalidURLException.class);
    }

    @Test
    void normaliseUrl_throwsOnGibberish() {
        assertThatThrownBy(() -> service.normaliseUrl(":::not-a-url"))
                .isInstanceOf(InvalidURLException.class);
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // HTML parsing helpers
    // ═══════════════════════════════════════════════════════════════════════════

    @Test
    void extractTitle_returnsTitle() {
        Document doc = Jsoup.parse(SAMPLE_HTML);
        assertThat(service.extractTitle(doc)).isEqualTo("Hello World");
    }

    @Test
    void extractTitle_returnsNullWhenAbsent() {
        Document doc = Jsoup.parse("<html><body></body></html>");
        assertThat(service.extractTitle(doc)).isNull();
    }

    @Test
    void extractMetaDescription_returnsDescription() {
        Document doc = Jsoup.parse(SAMPLE_HTML);
        assertThat(service.extractMetaDescription(doc)).isEqualTo("A sample page.");
    }

    @Test
    void extractMetaDescription_returnsNullWhenAbsent() {
        Document doc = Jsoup.parse("<html><head></head><body></body></html>");
        assertThat(service.extractMetaDescription(doc)).isNull();
    }

    @Test
    void countH1_returnsCorrectCount() {
        Document doc = Jsoup.parse(SAMPLE_HTML);
        assertThat(service.countH1(doc)).isEqualTo(2);
    }

    @Test
    void countH1_returnsZeroWhenNoH1() {
        Document doc = Jsoup.parse("<html><body><h2>Sub</h2></body></html>");
        assertThat(service.countH1(doc)).isEqualTo(0);
    }

    @Test
    void countImagesMissingAlt_countsEmptyAndMissingAlt() {
        Document doc = Jsoup.parse(SAMPLE_HTML);
        // b.jpg → empty alt, c.jpg → no alt = 2 missing
        assertThat(service.countImagesMissingAlt(doc)).isEqualTo(2);
    }

    @Test
    void countImagesMissingAlt_returnsZeroWhenAllHaveAlt() {
        String html = "<html><body><img src='a.jpg' alt='desc'></body></html>";
        Document doc = Jsoup.parse(html);
        assertThat(service.countImagesMissingAlt(doc)).isEqualTo(0);
    }

    @Test
    void countWords_countsVisibleText() {
        Document doc = Jsoup.parse(
                "<html><body><p>one two three</p></body></html>");
        assertThat(service.countWords(doc)).isEqualTo(3);
    }

    @Test
    void countWords_ignoresScriptContent() {
        String html = """
                <html><body>
                  <p>visible</p>
                  <script>var x = 'should not count';</script>
                </body></html>
                """;
        Document doc = Jsoup.parse(html);
        assertThat(service.countWords(doc)).isEqualTo(1);
    }

    @Test
    void countWords_returnsZeroForEmptyBody() {
        Document doc = Jsoup.parse("<html><body></body></html>");
        assertThat(service.countWords(doc)).isEqualTo(0);
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // audit() — happy path via MockWebServer
    // ═══════════════════════════════════════════════════════════════════════════

    @Test
    void audit_happyPath_returnsFullReport() {
        mockWebServer.enqueue(new MockResponse()
                .setResponseCode(200)
                .setHeader("Content-Type", "text/html; charset=UTF-8")
                .setBody(SAMPLE_HTML));

        String url = mockWebServer.url("/").toString();
        AuditReport report = service.audit(url);

        assertThat(report.getHttpStatus()).isEqualTo(200);
        assertThat(report.getPageTitle()).isEqualTo("Hello World");
        assertThat(report.getMetaDescription()).isEqualTo("A sample page.");
        assertThat(report.getH1Count()).isEqualTo(2);
        assertThat(report.getImagesMissingAlt()).isEqualTo(2);
        assertThat(report.getWordCount()).isGreaterThan(0);
        assertThat(report.getResponseTimeMs()).isGreaterThanOrEqualTo(0);
    }

    // ── Failure case 1 — Non-HTML ─────────────────────────────────────────────

    @Test
    void audit_nonHtmlResponse_throwsNonHTMLException() {
        mockWebServer.enqueue(new MockResponse()
                .setResponseCode(200)
                .setHeader("Content-Type", "application/pdf")
                .setBody("%PDF binary content"));

        String url = mockWebServer.url("/file.pdf").toString();

        assertThatThrownBy(() -> service.audit(url))
                .isInstanceOf(NonHTMLException.class)
                .hasMessageContaining("application/pdf");
    }

    // ── Failure case 2 — 404 still returns a report ───────────────────────────

    @Test
    void audit_404Page_returnsReportWithStatus404() {
        mockWebServer.enqueue(new MockResponse()
                .setResponseCode(404)
                .setHeader("Content-Type", "text/html; charset=UTF-8")
                .setBody("<html><body><h1>Not Found</h1></body></html>"));

        String url = mockWebServer.url("/missing").toString();
        AuditReport report = service.audit(url);

        assertThat(report.getHttpStatus()).isEqualTo(404);
        assertThat(report.getH1Count()).isEqualTo(1);
    }

    // ── Failure case 3 — Invalid URL structure ────────────────────────────────

    @Test
    void audit_invalidUrl_throwsInvalidURLException() {
        assertThatThrownBy(() -> service.audit("not-a-real-url!!!"))
                .isInstanceOf(InvalidURLException.class);
    }
}
