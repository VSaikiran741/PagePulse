function SkeletonBlock({ width = "100%", height = "20px", style = {} }) {
  return (
    <div
      className="skeleton"
      style={{ width, height, borderRadius: "6px", ...style }}
    />
  );
}

export default function SkeletonReport() {
  return (
    <div style={{ marginTop: "4px", animation: "fadeIn 0.3s ease" }}>
      {/* Header skeleton */}
      <div
        className="glass"
        style={{
          borderRadius: "var(--radius)",
          padding: "24px",
          marginBottom: "16px",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        }}
      >
        <SkeletonBlock width="60%" height="14px" />
        <SkeletonBlock width="40%" height="24px" />
        <SkeletonBlock width="80%" height="14px" />
        <div style={{ display: "flex", gap: "8px", marginTop: "4px" }}>
          <SkeletonBlock width="80px" height="26px" style={{ borderRadius: "999px" }} />
          <SkeletonBlock width="100px" height="26px" style={{ borderRadius: "999px" }} />
        </div>
      </div>

      {/* Metrics skeleton */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))",
          gap: "14px",
          marginBottom: "16px",
        }}
      >
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="glass"
            style={{
              borderRadius: "var(--radius)",
              padding: "20px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <SkeletonBlock width="32px" height="32px" style={{ borderRadius: "8px" }} />
            <SkeletonBlock width="70%" height="12px" />
            <SkeletonBlock width="50%" height="28px" />
            <SkeletonBlock width="90%" height="12px" />
          </div>
        ))}
      </div>

      {/* Checklist skeleton */}
      <div className="glass" style={{ borderRadius: "var(--radius)", padding: "22px", marginBottom: "16px" }}>
        <SkeletonBlock width="200px" height="18px" style={{ marginBottom: "16px" }} />
        {[...Array(5)].map((_, i) => (
          <div key={i} style={{ display: "flex", gap: "10px", marginBottom: "12px", alignItems: "center" }}>
            <SkeletonBlock width="22px" height="22px" style={{ borderRadius: "50%", flexShrink: 0 }} />
            <SkeletonBlock width={`${60 + i * 7}%`} height="14px" />
          </div>
        ))}
      </div>
    </div>
  );
}
