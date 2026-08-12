export default function Nav() {
  return (
    <nav style={{ padding: "28px 0" }}>
      <div
        style={{
          maxWidth: "1080px",
          margin: "0 auto",
          padding: "0 28px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            fontFamily: "var(--font-heading)",
            fontWeight: 500,
            fontSize: "18px",
            letterSpacing: "-0.01em",
          }}
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="0.5"
              y="0.5"
              width="27"
              height="27"
              rx="6"
              fill="#F6F4EF"
              stroke="#1B1B19"
            />
            <rect x="7" y="11" width="3.2" height="9" fill="#0F6E56" />
            <rect x="12.4" y="7" width="3.2" height="13" fill="#0F6E56" />
            <rect x="17.8" y="11" width="3.2" height="9" fill="#0F6E56" />
          </svg>
          anteroom
        </div>

        {/* Nav note */}
        <div
          className="eyebrow"
          style={{ color: "var(--color-warm-gray)" }}
          aria-label="Currently collecting early access sign-ups"
        >
          now collecting early access sign-ups
        </div>
      </div>
    </nav>
  );
}
