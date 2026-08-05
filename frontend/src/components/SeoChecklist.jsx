function CheckItem({ pass, label, detail }) {
  return (
    <div
      style={{
        display: "flex",
        gap: "12px",
        alignItems: "flex-start",
        padding: "10px 0",
        borderBottom: "1px solid var(--border)",
      }}
    >
      {/* Status dot */}
      <div
        style={{
          width: "22px",
          height: "22px",
          borderRadius: "50%",
          background: pass ? "rgba(34,197,94,0.15)" : "rgba(239,68,68,0.15)",
          border: `1.5px solid ${pass ? "var(--green)" : "var(--red)"}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "0.65rem",
          fontWeight: 800,
          color: pass ? "var(--green)" : "var(--red)",
          flexShrink: 0,
          marginTop: "1px",
        }}
      >
        {pass ? "✓" : "✗"}
      </div>

      <div>
        <div style={{ fontSize: "0.875rem", fontWeight: 600, color: pass ? "var(--text)" : "var(--text-2)", marginBottom: "2px" }}>
          {label}
        </div>
        <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", lineHeight: 1.5 }}>
          {detail}
        </div>
      </div>
    </div>
  );
}

export default function SeoChecklist({ data }) {
  const checks = [
    {
      pass: !!data.pageTitle,
      label: "Page has a title",
      detail: data.pageTitle
        ? `Title: "${data.pageTitle}"`
        : "No <title> tag found — critical for SEO.",
    },
    {
      pass: !!data.metaDescription,
      label: "Meta description present",
      detail: data.metaDescription
        ? `"${data.metaDescription.slice(0, 80)}${data.metaDescription.length > 80 ? "…" : ""}"`
        : "Missing meta description — add one to improve click-through rates.",
    },
    {
      pass: data.h1Count === 1,
      label: "Exactly one H1 tag",
      detail: data.h1Count === 0
        ? "No H1 found — add a primary heading."
        : data.h1Count === 1
        ? "H1 structure is correct."
        : `${data.h1Count} H1 tags found — consolidate into one.`,
    },
    {
      pass: data.imagesMissingAlt === 0,
      label: "All images have alt text",
      detail: data.imagesMissingAlt === 0
        ? "Every image has an alt attribute — great for accessibility."
        : `${data.imagesMissingAlt} image(s) missing alt text — fix for accessibility & SEO.`,
    },
    {
      pass: data.wordCount >= 300,
      label: "Sufficient content length",
      detail: data.wordCount >= 300
        ? `${data.wordCount.toLocaleString()} words — solid content depth.`
        : `Only ${data.wordCount} words — consider adding more content (aim for 300+).`,
    },
    {
      pass: data.responseTimeMs < 1000,
      label: "Fast server response",
      detail: data.responseTimeMs < 1000
        ? `${data.responseTimeMs}ms — well within the 1s threshold.`
        : `${data.responseTimeMs}ms — above 1s, consider server-side optimisations.`,
    },
    {
      pass: data.httpStatus >= 200 && data.httpStatus < 300,
      label: "Successful HTTP status",
      detail: data.httpStatus >= 200 && data.httpStatus < 300
        ? `HTTP ${data.httpStatus} — page loaded successfully.`
        : `HTTP ${data.httpStatus} — non-success response code.`,
    },
  ];

  const score = checks.filter((c) => c.pass).length;
  const percent = Math.round((score / checks.length) * 100);
  const scoreGrad =
    percent >= 80 ? "var(--grad-green)" :
    percent >= 50 ? "var(--grad-yellow)" : "var(--grad-red)";

  return (
    <div
      className="glass"
      style={{
        borderRadius: "var(--radius)",
        padding: "22px 24px",
        marginBottom: "16px",
        animation: "fadeInUp 0.5s ease 0.25s both",
      }}
    >
      {/* Header row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
        <div>
          <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text)" }}>
            SEO Checklist
          </h3>
          <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "2px" }}>
            {score} of {checks.length} checks passed
          </p>
        </div>

        {/* Score circle */}
        <div
          style={{
            width: "56px",
            height: "56px",
            borderRadius: "50%",
            background: scoreGrad,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: percent >= 80
              ? "0 4px 16px rgba(34,197,94,0.4)"
              : percent >= 50
              ? "0 4px 16px rgba(234,179,8,0.4)"
              : "0 4px 16px rgba(239,68,68,0.4)",
          }}
        >
          <span style={{ fontSize: "1rem", fontWeight: 900, color: "#fff", lineHeight: 1 }}>
            {percent}
          </span>
          <span style={{ fontSize: "0.55rem", color: "rgba(255,255,255,0.8)", fontWeight: 600, textTransform: "uppercase" }}>
            score
          </span>
        </div>
      </div>

      {/* Progress bar */}
      <div
        style={{
          height: "4px",
          background: "rgba(255,255,255,0.07)",
          borderRadius: "2px",
          marginBottom: "16px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${percent}%`,
            background: scoreGrad,
            borderRadius: "2px",
            transition: "width 1s ease",
          }}
        />
      </div>

      {/* Check items */}
      <div>
        {checks.map((c, i) => (
          <div key={i} style={{ animation: `fadeInUp 0.3s ease ${0.04 * i}s both` }}>
            <CheckItem {...c} />
          </div>
        ))}
      </div>
    </div>
  );
}
