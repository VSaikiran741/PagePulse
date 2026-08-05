import { useEffect, useState } from "react";

export default function Header() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 80); }, []);

  return (
    <header
      style={{
        textAlign: "center",
        marginBottom: "44px",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(-16px)",
        transition: "opacity 0.6s ease, transform 0.6s ease",
      }}
    >
      {/* Logo */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "14px",
          marginBottom: "16px",
        }}
      >
        {/* Animated icon */}
        <div
          style={{
            width: "52px",
            height: "52px",
            background: "var(--grad-brand)",
            borderRadius: "16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.5rem",
            animation: "float 3s ease-in-out infinite",
            boxShadow: "0 8px 32px rgba(108,99,255,0.4)",
          }}
        >
          📡
        </div>

        <div style={{ textAlign: "left" }}>
          <h1
            style={{
              fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
              fontWeight: 900,
              letterSpacing: "-1px",
              lineHeight: 1,
            }}
            className="gradient-text"
          >
            Page Pulse
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.75rem", fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase", marginTop: "3px" }}>
            Website Health Auditor
          </p>
        </div>
      </div>

      {/* Tagline */}
      <p style={{ color: "var(--text-2)", fontSize: "1.05rem", maxWidth: "480px", margin: "0 auto", lineHeight: 1.6 }}>
        Instant SEO & performance insights for any public URL
      </p>

      {/* Swagger link pill */}
      <a
        href="http://localhost:8080/swagger-ui.html"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          marginTop: "16px",
          padding: "6px 14px",
          background: "rgba(108,99,255,0.1)",
          border: "1px solid rgba(108,99,255,0.25)",
          borderRadius: "999px",
          fontSize: "0.78rem",
          color: "var(--accent-2)",
          fontWeight: 500,
          transition: "background 0.2s, border-color 0.2s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "rgba(108,99,255,0.2)";
          e.currentTarget.style.borderColor = "rgba(108,99,255,0.5)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "rgba(108,99,255,0.1)";
          e.currentTarget.style.borderColor = "rgba(108,99,255,0.25)";
        }}
      >
        <span>📖</span> View API Docs (Swagger)
      </a>
    </header>
  );
}
