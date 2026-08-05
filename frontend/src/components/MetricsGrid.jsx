import { useState } from "react";

function MetricCard({ icon, label, value, unit, note, state, description }) {
  const [hovered, setHovered] = useState(false);

  const colours = {
    good:    { grad: "var(--grad-green)",  glow: "rgba(34,197,94,0.25)",  text: "var(--green)"  },
    warn:    { grad: "var(--grad-yellow)", glow: "rgba(234,179,8,0.25)",  text: "var(--yellow)" },
    danger:  { grad: "var(--grad-red)",    glow: "rgba(239,68,68,0.25)",  text: "var(--red)"    },
    neutral: { grad: "var(--grad-brand)",  glow: "rgba(108,99,255,0.25)", text: "var(--accent)" },
  };

  const c = colours[state] || colours.neutral;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      title={description}
      style={{
        background: hovered ? "var(--bg-card-hover)" : "var(--bg-card)",
        border: `1px solid ${hovered ? "rgba(255,255,255,0.14)" : "var(--border)"}`,
        borderRadius: "var(--radius)",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        transition: "all 0.25s ease",
        cursor: "default",
        boxShadow: hovered ? `0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.06)` : "none",
        transform: hovered ? "translateY(-2px)" : "none",
        backdropFilter: "blur(20px)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Glow accent bar at top */}
      <div
        style={{
          position: "absolute",
          top: 0, left: 0, right: 0,
          height: "2px",
          background: hovered ? c.grad : "transparent",
          transition: "background 0.25s",
          borderRadius: "var(--radius) var(--radius) 0 0",
        }}
      />

      {/* Icon */}
      <div
        style={{
          width: "40px",
          height: "40px",
          background: `${c.glow}`,
          border: `1px solid ${c.text}30`,
          borderRadius: "10px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "1.2rem",
        }}
      >
        {icon}
      </div>

      {/* Label */}
      <div style={{ fontSize: "0.7rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
        {label}
      </div>

      {/* Value */}
      <div style={{ display: "flex", alignItems: "baseline", gap: "5px" }}>
        <span style={{ fontSize: "2rem", fontWeight: 900, color: c.text, lineHeight: 1 }}>
          {value}
        </span>
        <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 500 }}>
          {unit}
        </span>
      </div>

      {/* Note chip */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "4px",
          fontSize: "0.72rem",
          fontWeight: 600,
          color: c.text,
          background: `${c.glow}`,
          padding: "3px 8px",
          borderRadius: "999px",
          width: "fit-content",
        }}
      >
        {state === "good" ? "✓" : state === "danger" ? "✗" : "~"} {note}
      </div>
    </div>
  );
}

export default function MetricsGrid({ data }) {
  const metrics = [
    {
      icon: "🏷️",
      label: "H1 Tags",
      value: data.h1Count,
      unit: "found",
      note: data.h1Count === 0 ? "Missing" : data.h1Count > 1 ? "Too many" : "Perfect",
      state: data.h1Count === 0 ? "danger" : data.h1Count > 1 ? "warn" : "good",
      description: "Pages should have exactly one H1 tag for good SEO structure.",
    },
    {
      icon: "🖼️",
      label: "Missing Alt Text",
      value: data.imagesMissingAlt,
      unit: "images",
      note: data.imagesMissingAlt === 0 ? "All good" : "Fix needed",
      state: data.imagesMissingAlt === 0 ? "good" : "danger",
      description: "Images without alt text hurt accessibility and SEO rankings.",
    },
    {
      icon: "📝",
      label: "Word Count",
      value: data.wordCount.toLocaleString(),
      unit: "words",
      note: data.wordCount < 300 ? "Too thin" : data.wordCount > 2000 ? "Long-form" : "Good length",
      state: data.wordCount < 300 ? "warn" : "good",
      description: "Content with 300+ words generally ranks better in search results.",
    },
    {
      icon: "⏱️",
      label: "Response Time",
      value: data.responseTimeMs,
      unit: "ms",
      note: data.responseTimeMs < 500 ? "Excellent" : data.responseTimeMs < 2000 ? "Moderate" : "Slow",
      state: data.responseTimeMs < 500 ? "good" : data.responseTimeMs < 2000 ? "warn" : "danger",
      description: "Faster response times improve user experience and Core Web Vitals.",
    },
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(185px, 1fr))",
        gap: "14px",
        marginBottom: "16px",
      }}
    >
      {metrics.map((m, i) => (
        <div
          key={m.label}
          style={{
            animation: `fadeInUp 0.4s ease ${0.05 * i}s both`,
          }}
        >
          <MetricCard {...m} />
        </div>
      ))}
    </div>
  );
}
