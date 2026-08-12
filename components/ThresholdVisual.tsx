const pills = ["gmail", "calendar", "hubspot", "slack", "notes"];

export default function ThresholdVisual() {
  return (
    <div
      style={{
        background: "var(--color-paper-raised)",
        border: "1px solid var(--color-warm-gray-light)",
        borderRadius: "14px",
        padding: "28px 24px",
      }}
    >
      {/* Before row */}
      <p
        className="eyebrow"
        style={{ marginBottom: "14px", color: "var(--color-warm-gray)" }}
      >
        before — scattered
      </p>

      <div
        style={{ display: "flex", alignItems: "center", gap: "14px" }}
      >
        {/* Scattered source pills */}
        <div
          style={{ display: "flex", flexWrap: "wrap", gap: "8px", flex: 1 }}
          aria-label="Scattered data sources"
        >
          {pills.map((pill) => (
            <span
              key={pill}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "12px",
                padding: "6px 10px",
                borderRadius: "6px",
                background: "var(--color-warm-gray-light)",
                color: "#55524a",
              }}
            >
              {pill}
            </span>
          ))}
        </div>

        {/* Gate / filter icon */}
        <div
          aria-hidden="true"
          style={{
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "56px",
            height: "56px",
            borderRadius: "12px",
            background: "var(--color-ink)",
          }}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 22 22"
            fill="none"
            aria-hidden="true"
          >
            <rect x="4" y="9" width="3" height="8" fill="#F6F4EF" />
            <rect x="9.5" y="5" width="3" height="12" fill="#F6F4EF" />
            <rect x="15" y="9" width="3" height="8" fill="#F6F4EF" />
          </svg>
        </div>
      </div>

      {/* Brief card */}
      <div
        style={{
          marginTop: "20px",
          border: "1px solid var(--color-warm-gray-light)",
          borderRadius: "10px",
          padding: "18px",
          background: "var(--color-teal-tint)",
        }}
      >
        <p
          className="eyebrow"
          style={{ color: "#0b5643", marginBottom: "8px" }}
        >
          after — meeting brief
        </p>
        <p style={{ fontSize: "14px", color: "#1c3a32", lineHeight: 1.55 }}>
          <strong>Acme Agency</strong> call at 2:00 PM. I&apos;ve summarized
          the last 3 emails and deal history. They raised concerns about
          pricing two weeks ago — you may want to address that today.
        </p>
      </div>
    </div>
  );
}
