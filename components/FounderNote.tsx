export default function FounderNote() {
  return (
    <section
      style={{ padding: "0 0 56px" }}
      aria-label="A note from the founder"
    >
      <div
        style={{
          maxWidth: "1080px",
          margin: "0 auto",
          padding: "0 28px",
        }}
      >
        <div
          style={{
            border: "1px solid var(--color-warm-gray-light)",
            borderRadius: "12px",
            padding: "26px 28px",
            background: "var(--color-paper-raised)",
            maxWidth: "640px",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              color: "var(--color-teal)",
              display: "block",
              marginBottom: "12px",
            }}
          >
            a note from the builder
          </span>
          <p
            style={{
              fontSize: "15px",
              color: "#4a4944",
              lineHeight: 1.7,
            }}
          >
            Building Anteroom solo right now — one developer, no funding,
            building in public. If this sounds useful, I&apos;d love your input
            while it&apos;s still early.{" "}
            <a
              href="https://x.com/Zoilist_x"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "var(--color-teal)",
                textDecoration: "none",
                fontWeight: 500,
              }}
            >
              Follow along on X
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
