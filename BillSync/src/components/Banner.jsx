function Banner({ soon, overdue, onClose }) {
  const msgs = [];
  if (soon > 0)    msgs.push(`${soon} bill${soon > 1 ? "s" : ""} due soon`);
  if (overdue > 0) msgs.push(`${overdue} overdue bill${overdue > 1 ? "s" : ""}`);

  if (!msgs.length) return null;

  return (
    <div className="notif-banner">
      <div className="notif-dot"></div>
      <span className="notif-text">⚠ {msgs.join(" · ")}</span>
      <button className="notif-close" onClick={onClose}>✕</button>
    </div>
  );
}

export default Banner;