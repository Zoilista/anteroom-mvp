import WaitlistForm from "./WaitlistForm";

export default function WaitlistCTA() {
  return (
    <section
      style={{ padding: "72px 0" }}
      aria-labelledby="cta-heading"
    >
      <div
        style={{
          background: "var(--color-ink)",
          color: "var(--color-paper)",
          borderRadius: "16px",
          padding: "56px 44px",
          textAlign: "center",
          margin: "0 28px",
        }}
        className="cta-box"
      >
        <p
          className="eyebrow"
          style={{ color: "#8c8a83" }}
        >
          early access
        </p>
        <h2
          id="cta-heading"
          style={{
            fontFamily: "var(--font-heading)",
            color: "var(--color-paper)",
            fontSize: "clamp(24px, 3vw, 32px)",
            marginTop: "10px",
          }}
        >
          Be among the first to get in.
        </h2>
        <p style={{ color: "#c7c4bc", marginTop: "12px", fontSize: "16px" }}>
          We&apos;re building for teams of 5–50. First invites go out in the coming weeks.
        </p>

        <WaitlistForm variant="cta" />

        <p
          style={{
            marginTop: "14px",
            fontSize: "13px",
            color: "#8c8a83",
          }}
        >
          We&apos;ll only use your email to send early access invites. No spam, never shared with third parties.
        </p>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 820px) {
          .cta-box {
            margin: 0 16px !important;
            padding: 40px 24px !important;
          }
        }
      `}</style>
    </section>
  );
}
