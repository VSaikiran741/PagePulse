function statusInfo(code) {
  if (code >= 500) return { label: `${code} Server Error`, grad: "var(--grad-red)",    glow: "rgba(239,68,68,0.3)"   };
  if (code >= 400) return { label: `${code} Client Error`, grad: "var(--grad-yellow)", glow: "rgba(234,179,8,0.3)"   };
  if (code >= 300) return { label: `${code} Redirect`,     grad: "var(--grad-yellow)", glow: "rgba(234,179,8,0.3)"   };
  return               { label: `${code} OK`,              grad: "var(--grad-green)",  glow: "rgba(34,197,94,0.3)"   };
}

function Pill({ children, grad, glow }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "5px",
        padding: "5px 13px",
        borderRadius: "999px",
        fontSize: "0.78rem",
        fontWeight: 700,
        background: grad,
        boxShadow: `0 2px 12px ${glow}`,
        color: "#fff",
        letterSpacing: "0.02em",
      }}
    >
      {children}
    </span>
  );
}

export default function ReportHeader({ data }) {
  const status = statusInfo(data.httpStatus);
  const speedLabel =
    data.responseTimeMs < 500 ? "⚡ Fast" :
    data.responseTimeMs < 2000 ? "🕐 Moderate" : "🐢 Slow";
  const speedGrad =
    data.responseTimeMs < 500 ? "var(--grad-green)" :
    data.responseTimeMs < 2000 ? "var(--grad-yellow)" : "var(--grad-red)";
  const speedGlow =
    data.responseTimeMs < 500 ? "rgba(34,197,94,0.3)" :
    data.responseTimeMs < 2000 ? "rgba(234,179,8,0.3)" : "rgba(239,68,68,0.3)";

  return (
    <div
      className="glass"
      style={{
        borderRadius: "var(--radius)",
        padding: "26px 28px",
        marginBottom: "16px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative corner glow */}
      <div
        style={{
          position: "absolute",
          top: "-40px",
          right: "-40px",
          width: "160px",
          height: "160px",
          background: "radial-gradient(circle, rgba(108,99,255,0.15), transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* URL */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "7px",
          marginBottom: "10px",
        }}
      >
        <span style={{ fontSize: "0.75rem" }}>🌐</span>
        <a
          href={data.url}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontSize: "0.78rem",
            color: "var(--text-muted)",
            wordBreak: "break-all",
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          {data.url}
        </a>
      </div>

      {/* Title */}
      <h2
        style={{
          fontSize: "clamp(1.1rem, 2.5vw, 1.4rem)",
          fontWeight: 800,
          letterSpacing: "-0.3px",
          marginBottom: "6px",
          color: "var(--text)",
        }}
      >
        {data.pageTitle || <em style={{ color: "var(--text-muted)", fontStyle: "italic" }}>No title found</em>}
      </h2>

      {/* Meta description */}
      <p
        style={{
          fontSize: "0.875rem",
          color: data.metaDescription ? "var(--text-2)" : "var(--yellow)",
          lineHeight: 1.6,
          marginBottom: "16px",
        }}
      >
        {data.metaDescription ?? "⚠ No meta description — add one to improve SEO"}
      </p>

      {/* Badges */}
      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" }}>
        <Pill grad={status.grad} glow={status.glow}>
          {status.label}
        </Pill>
        <Pill grad={speedGrad} glow={speedGlow}>
          {speedLabel} · {data.responseTimeMs} ms
        </Pill>
        <span
          style={{
            fontSize: "0.72rem",
            color: "var(--text-muted)",
            fontFamily: "'JetBrains Mono', monospace",
            padding: "5px 12px",
            background: "rgba(255,255,255,0.04)",
            borderRadius: "999px",
            border: "1px solid var(--border)",
          }}
        >
          {data.contentType.split(";")[0]}
        </span>
      </div>
    </div>
  );
}
