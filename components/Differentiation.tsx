const comparisons = [
  {
    tag: "vs. Notion AI / docs tools",
    title: "Organizes what you wrote. We pull what you didn't.",
    body: "Notion AI works with what you've already written down. Anteroom doesn't wait for you to write anything — it pulls context from email, calendar, and CRM automatically, before you ask.",
  },
  {
    tag: "vs. Meeting notetakers (Fathom, Otter)",
    title: "They recap. We brief.",
    body: "Notetakers summarize meetings after they happen. Anteroom briefs you before they happen — and follows up after, with your approval, so the next step actually gets done.",
  },
  {
    tag: "vs. Zapier / Make",
    title: "They run rules. We understand context.",
    body: "Automation tools require you to build every workflow yourself, rule by rule. Anteroom reads the situation on its own and suggests the next action — you approve, it executes.",
  },
];

export default function Differentiation() {
  return (
    <section
      style={{ padding: "72px 0" }}
      aria-labelledby="differentiation-heading"
    >
      <div
        style={{
          maxWidth: "1080px",
          margin: "0 auto",
          padding: "0 28px",
        }}
      >
        {/* Section head */}
        <div style={{ maxWidth: "60ch", marginBottom: "44px" }}>
          <h2
            id="differentiation-heading"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(26px, 3vw, 34px)",
            }}
          >
            Not another Notion AI, not another meeting bot.
          </h2>
          <p
            style={{
              marginTop: "14px",
              fontSize: "16px",
              color: "#5a5850",
              lineHeight: 1.65,
            }}
          >
            There are tools that organize, tools that transcribe, and tools that
            automate. Anteroom sits in a different place — between your data
            and your next conversation.
          </p>
        </div>

        {/* Comparison cards grid */}
        <div
          className="diff-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "20px",
          }}
        >
          {comparisons.map((card) => (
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
                  fontSize: "11px",
                  color: "var(--color-warm-gray)",
                  marginBottom: "14px",
                  display: "block",
                  letterSpacing: "0.01em",
                }}
              >
                {card.tag}
              </span>
              <h3
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "17px",
                  marginBottom: "10px",
                  lineHeight: 1.35,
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
          .diff-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
