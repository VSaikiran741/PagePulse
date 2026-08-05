export default function Footer() {
  return (
    <footer
      style={{
        width: "100%",
        borderTop: "1px solid var(--border)",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "8px",
        background: "rgba(0,0,0,0.2)",
        backdropFilter: "blur(10px)",
      }}
    >
      {/* Branding row */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <span style={{ fontSize: "1rem" }}>📡</span>
        <span style={{ fontWeight: 700, fontSize: "0.9rem", color: "var(--text)" }}>
          Page Pulse
        </span>
      </div>

      {/* ✅ Required credit line — exactly as specified in the assignment */}
      <a
        href="https://digitalheroesco.com"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          fontSize: "0.85rem",
          fontWeight: 600,
          color: "var(--accent-2)",
          textDecoration: "none",
          padding: "6px 16px",
          border: "1px solid rgba(108,99,255,0.25)",
          borderRadius: "999px",
          background: "rgba(108,99,255,0.08)",
          transition: "all 0.2s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "rgba(108,99,255,0.18)";
          e.currentTarget.style.borderColor = "rgba(108,99,255,0.5)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "rgba(108,99,255,0.08)";
          e.currentTarget.style.borderColor = "rgba(108,99,255,0.25)";
        }}
      >
        Built for Digital Heroes Training Task
      </a>

      {/* Secondary links */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "16px",
          marginTop: "4px",
        }}
      >
        <a
          href="http://localhost:8080/swagger-ui.html"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontSize: "0.75rem",
            color: "var(--text-muted)",
            textDecoration: "none",
            transition: "color 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent-2)")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
        >
          API Docs ↗
        </a>
      </div>
    </footer>
  );
}
