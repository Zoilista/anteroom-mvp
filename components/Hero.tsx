import ThresholdVisual from "./ThresholdVisual";
import WaitlistForm from "./WaitlistForm";

export default function Hero() {
  return (
    <header
      style={{ padding: "64px 0 88px" }}
      aria-label="Anteroom hero section"
    >
      <div
        style={{
          maxWidth: "1080px",
          margin: "0 auto",
          padding: "0 28px",
          display: "grid",
          gridTemplateColumns: "1.1fr 1fr",
          gap: "56px",
          alignItems: "center",
        }}
        className="hero-grid"
      >
        {/* Left column */}
        <div>
          <p className="eyebrow">The context layer for B2B teams</p>
          <h1
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(34px, 4.4vw, 52px)",
              maxWidth: "12ch",
              marginTop: "12px",
            }}
          >
            Walk into every meeting already briefed.
          </h1>
          <p
            style={{
              marginTop: "20px",
              fontSize: "18px",
              color: "#4a4944",
              maxWidth: "46ch",
              lineHeight: 1.65,
            }}
          >
            Anteroom connects your email, calendar, and CRM — briefing you
            before every call, flagging at-risk deals, and sending follow-ups
            with your approval.
          </p>

          <WaitlistForm variant="hero" />

          <p
            style={{
              marginTop: "14px",
              fontSize: "13px",
              color: "var(--color-warm-gray)",
            }}
          >
            We&apos;ll only use your email to send early access invites. No spam, never shared with third parties.
          </p>
        </div>

        {/* Right column */}
        <ThresholdVisual />
      </div>

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 820px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </header>
  );
}
