const EMOJIS = {
  Entertainment: "🎵",
  Utilities: "⚡",
  Cloud: "☁️",
  Internet: "🌐",
  Insurance: "🛡️",
  Rent: "🏠",
  Food: "🍔",
  Other: "📦",
}

const COLORS = {
  Entertainment: "rgba(255,78,205,0.12)",
  Utilities:     "rgba(255,209,102,0.12)",
  Cloud:         "rgba(0,194,255,0.12)",
  Internet:      "rgba(44,182,125,0.12)",
  Insurance:     "rgba(127,90,240,0.12)",
  Rent:          "rgba(255,120,90,0.12)",
  Food:          "rgba(255,159,67,0.12)",
  Other:         "rgba(138,138,154,0.12)",
}

function BillCard({ bill, onMarkPaid, onDelete }) {

  const emoji = EMOJIS[bill.category] || "📄"
  const color = COLORS[bill.category] || "rgba(127,90,240,0.12)"

  return (
    <div className={`bill-card ${bill.status}`}>

      {/* LEFT SIDE */}
      <div className="bill-left">

        <div className="bill-icon-wrap" style={{ background: color }}>
          {emoji}
        </div>

        <div>
          <div className="bill-title">{bill.name}</div>
          <div className="bill-meta">
            {bill.category} · Due {bill.dueDate}
          </div>
        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="bill-right2">

        <span className={`badge badge-${bill.status}`}>
          {bill.status === "soon"     ? "Due Soon"
          : bill.status === "overdue" ? "Overdue"
          : "Paid"}
        </span>

        <div className="bill-amount">₹{bill.amount}</div>

        <div className="bill-actions">
          {bill.status !== "paid" && (
            <button
              className="action-btn pay"
              onClick={() => onMarkPaid(bill.id)}
            >
              ✓
            </button>
          )}
          <button
            className="action-btn del"
            onClick={() => onDelete(bill.id)}
          >
            ✕
          </button>
        </div>

      </div>
    </div>
  )
}

export default BillCard