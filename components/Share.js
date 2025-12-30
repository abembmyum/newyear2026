export default function Share() {
  const message = encodeURIComponent("🎉 Happy New Year 2026! ✨ Check this out:");
  const url = encodeURIComponent(window?.location?.href || "");

  return (
    <div
      style={{
        position: "fixed",
        top: "140px",
        right: "30px",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        zIndex: 20,
      }}
    >
      <a
        className="glow-btn"
        href={`https://wa.me/?text=${message}%20${url}`}
        target="_blank"
      >
        WhatsApp
      </a>

      <a
        className="glow-btn"
        href={`https://www.instagram.com/`}
        target="_blank"
      >
        Instagram
      </a>
    </div>
  );
}
