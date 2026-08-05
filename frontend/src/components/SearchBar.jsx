import { useState, useRef } from "react";

export default function SearchBar({ onAudit, loading, error }) {
  const [url, setUrl]         = useState("");
  const [focused, setFocused] = useState(false);
  const inputRef              = useRef(null);

  function submit() {
    const trimmed = url.trim();
    if (!trimmed || loading) return;
    onAudit(trimmed);
  }

  function handleKey(e) {
    if (e.key === "Enter") submit();
  }

  const borderColor = error
    ? "rgba(239,68,68,0.6)"
    : focused
    ? "var(--border-focus)"
    : "var(--border)";

  const glowColor = error
    ? "0 0 0 3px rgba(239,68,68,0.15)"
    : focused
    ? "0 0 0 3px rgba(108,99,255,0.2)"
    : "none";

  return (
    <div style={{ marginBottom: "28px", animation: "fadeInUp 0.5s ease 0.1s both" }}>
      {/* Card */}
      <div
        className="glass"
        style={{
          borderRadius: "var(--radius)",
          padding: "20px",
          boxShadow: "var(--shadow-md)",
        }}
      >
        {/* Label */}
        <label
          style={{
            display: "block",
            fontSize: "0.75rem",
            fontWeight: 600,
            color: "var(--text-muted)",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            marginBottom: "10px",
          }}
        >
          Enter URL to Audit
        </label>

        {/* Input row */}
        <div style={{ display: "flex", gap: "10px" }}>
          {/* URL prefix decoration */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "0 12px",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-sm)",
              color: "var(--text-muted)",
              fontSize: "0.8rem",
              whiteSpace: "nowrap",
              userSelect: "none",
            }}
          >
            🔗
          </div>

          {/* Input */}
          <input
            ref={inputRef}
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={handleKey}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="https://example.com"
            autoComplete="off"
            spellCheck="false"
            style={{
              flex: 1,
              background: "var(--bg-input)",
              border: `1px solid ${borderColor}`,
              borderRadius: "var(--radius-sm)",
              color: "var(--text)",
              fontSize: "1rem",
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 500,
              padding: "13px 16px",
              outline: "none",
              boxShadow: glowColor,
              transition: "border-color 0.2s, box-shadow 0.2s",
            }}
          />

          {/* Button */}
          <AuditButton loading={loading} onClick={submit} />
        </div>

        {/* Quick examples */}
        <div style={{ marginTop: "12px", display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" }}>
          <span style={{ fontSize: "0.72rem", color: "var(--text-muted)", fontWeight: 500 }}>Try:</span>
          {["github.com", "bbc.com", "vercel.com"].map((site) => (
            <button
              key={site}
              onClick={() => { setUrl("https://" + site); inputRef.current?.focus(); }}
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid var(--border)",
                borderRadius: "999px",
                color: "var(--text-2)",
                fontSize: "0.72rem",
                padding: "3px 10px",
                cursor: "pointer",
                fontFamily: "inherit",
                transition: "background 0.15s, color 0.15s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(108,99,255,0.12)";
                e.currentTarget.style.color = "var(--accent-2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                e.currentTarget.style.color = "var(--text-2)";
              }}
            >
              {site}
            </button>
          ))}
        </div>
      </div>

      {/* Error banner */}
      {error && (
        <div
          role="alert"
          style={{
            marginTop: "12px",
            padding: "14px 18px",
            background: "rgba(239,68,68,0.08)",
            border: "1px solid rgba(239,68,68,0.25)",
            borderRadius: "var(--radius-sm)",
            display: "flex",
            gap: "10px",
            alignItems: "flex-start",
            animation: "fadeIn 0.3s ease",
          }}
        >
          <span style={{ fontSize: "1rem", flexShrink: 0 }}>⚠️</span>
          <div>
            <div style={{ fontWeight: 600, color: "#fca5a5", fontSize: "0.85rem", marginBottom: "2px" }}>
              Audit Failed
            </div>
            <div style={{ color: "var(--text-2)", fontSize: "0.82rem", lineHeight: 1.5 }}>
              {error}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function AuditButton({ loading, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      disabled={loading}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        overflow: "hidden",
        background: loading
          ? "rgba(108,99,255,0.4)"
          : hovered
          ? "linear-gradient(135deg, #7c74ff, #b899ff)"
          : "var(--grad-brand)",
        border: "none",
        borderRadius: "var(--radius-sm)",
        color: "#fff",
        fontSize: "0.9rem",
        fontWeight: 700,
        fontFamily: "inherit",
        padding: "13px 24px",
        cursor: loading ? "not-allowed" : "pointer",
        whiteSpace: "nowrap",
        boxShadow: loading ? "none" : hovered ? "0 4px 20px rgba(108,99,255,0.5)" : "0 2px 12px rgba(108,99,255,0.3)",
        transition: "all 0.2s ease",
        display: "flex",
        alignItems: "center",
        gap: "8px",
      }}
    >
      {loading ? (
        <>
          <span
            style={{
              width: "14px",
              height: "14px",
              border: "2px solid rgba(255,255,255,0.3)",
              borderTopColor: "#fff",
              borderRadius: "50%",
              animation: "spin 0.7s linear infinite",
              flexShrink: 0,
            }}
          />
          Auditing…
        </>
      ) : (
        <>Audit ↗</>
      )}
    </button>
  );
}
