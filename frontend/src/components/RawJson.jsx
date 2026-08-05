import { useState } from "react";

export default function RawJson({ data }) {
  const [open,    setOpen]    = useState(false);
  const [copied,  setCopied]  = useState(false);

  const json = JSON.stringify(data, null, 2);

  function copyJson() {
    navigator.clipboard.writeText(json).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div
      className="glass"
      style={{
        borderRadius: "var(--radius)",
        overflow: "hidden",
        marginBottom: "16px",
        animation: "fadeInUp 0.5s ease 0.3s both",
      }}
    >
      {/* Toggle row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "14px 20px",
          cursor: "pointer",
          userSelect: "none",
        }}
        onClick={() => setOpen((o) => !o)}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span
            style={{
              fontSize: "0.6rem",
              color: "var(--text-muted)",
              transition: "transform 0.2s",
              transform: open ? "rotate(90deg)" : "rotate(0deg)",
              display: "inline-block",
            }}
          >
            ▶
          </span>
          <span style={{ fontSize: "0.85rem", color: "var(--text-2)", fontWeight: 500 }}>
            Raw JSON Response
          </span>
          <span
            style={{
              fontSize: "0.7rem",
              padding: "2px 8px",
              background: "rgba(108,99,255,0.1)",
              border: "1px solid rgba(108,99,255,0.2)",
              borderRadius: "999px",
              color: "var(--accent-2)",
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            application/json
          </span>
        </div>

        {open && (
          <button
            onClick={(e) => { e.stopPropagation(); copyJson(); }}
            style={{
              background: copied ? "rgba(34,197,94,0.15)" : "rgba(255,255,255,0.05)",
              border: `1px solid ${copied ? "rgba(34,197,94,0.3)" : "var(--border)"}`,
              borderRadius: "var(--radius-xs)",
              color: copied ? "var(--green)" : "var(--text-muted)",
              fontSize: "0.75rem",
              fontFamily: "inherit",
              padding: "5px 12px",
              cursor: "pointer",
              transition: "all 0.2s",
              fontWeight: 500,
              display: "flex",
              alignItems: "center",
              gap: "5px",
            }}
          >
            {copied ? "✓ Copied!" : "Copy"}
          </button>
        )}
      </div>

      {/* JSON body */}
      {open && (
        <div style={{ borderTop: "1px solid var(--border)" }}>
          <pre
            style={{
              background: "rgba(0,0,0,0.3)",
              padding: "20px",
              fontSize: "0.8rem",
              fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
              color: "#c4b5fd",
              overflowX: "auto",
              whiteSpace: "pre",
              lineHeight: 1.7,
              maxHeight: "420px",
              overflowY: "auto",
            }}
          >
            {json}
          </pre>
        </div>
      )}
    </div>
  );
}
