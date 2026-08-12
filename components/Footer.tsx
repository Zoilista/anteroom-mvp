export default function Footer() {
  return (
    <footer
      style={{
        padding: "40px 0 60px",
        fontSize: "13px",
        color: "var(--color-warm-gray)",
      }}
    >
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
        <span>anteroom, 2026</span>
        {/* TODO: Görkem — buraya gerçek bir email adresi ekle (kişisel mailin ya da alacağın domain) */}
      </div>
    </footer>
  );
}
