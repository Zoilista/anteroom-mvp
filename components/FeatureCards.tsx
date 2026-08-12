const cards = [
  {
    tag: "01 — context",
    title: "Meeting briefs",
    body: "Before every call in your calendar, Anteroom automatically summarizes relevant emails and deal history. No more opening five tabs to prepare.",
  },
  {
    tag: "02 — signal",
    title: "Risk detection",
    body: "Spots stalled deals and overdue follow-ups before they slip, and alerts you proactively — so you're not constantly checking your CRM.",
  },
  {
    tag: "03 — action",
    title: "Approved sending",
    body: "Drafts your follow-up, waits for your approval, then sends it and updates your CRM. Not just a suggestion — it actually does the work.",
  },
];

export default function FeatureCards() {
  return (
    <section
      style={{ padding: "72px 0" }}
      aria-labelledby="how-it-works-heading"
    >
      <div
        style={{
          maxWidth: "1080px",
          margin: "0 auto",
          padding: "0 28px",
        }}
      >
        {/* Section head */}
        <div style={{ maxWidth: "56ch", marginBottom: "44px" }}>
          <p className="eyebrow" style={{ marginBottom: "10px" }}>
            how it works
          </p>
          <h2
            id="how-it-works-heading"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(26px, 3vw, 34px)",
            }}
          >
            Not reports. Actual actions.
          </h2>
        </div>

        {/* Cards grid */}
        <div
          className="cards-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "20px",
          }}
        >
          {cards.map((card) => (
            <article
              key={card.tag}
              style={{
                background: "var(--color-paper-raised)",
                border: "1px solid var(--color-warm-gray-light)",
                borderRadius: "12px",
                padding: "26px 22px",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "12px",
                  color: "var(--color-teal)",
                  marginBottom: "14px",
                  display: "block",
                }}
              >
                {card.tag}
              </span>
              <h3
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "18px",
                  marginBottom: "10px",
                }}
              >
                {card.title}
              </h3>
              <p style={{ fontSize: "14.5px", color: "#5a5850", lineHeight: 1.65 }}>
                {card.body}
              </p>
            </article>
          ))}
        </div>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 820px) {
          .cards-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
