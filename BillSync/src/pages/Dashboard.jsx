import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import Navbar from "../components/Navbar"
import Banner from "../components/Banner"
import BillCard from "../components/BillCard"
import Modal from "../components/Modal"

const API = "http://localhost:5000/api/bills";

function getToken() {
  return localStorage.getItem("token");
}

function Dashboard() {
  const navigate = useNavigate();

  const [bills,      setBills]      = useState([])
  const [filter,     setFilter]     = useState("all")
  const [showModal,  setShowModal]  = useState(false)
  const [showBanner, setShowBanner] = useState(true)
  const [toasts,     setToasts]     = useState([])
  const [loading,    setLoading]    = useState(true)

  useEffect(() => {
    const token = getToken();
    if (!token) {
      navigate("/");
      return;
    }
    fetchBills();
  }, []);

  async function fetchBills() {
    try {
      const res = await fetch(API, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      if (res.status === 401) {
        navigate("/");
        return;
      }
      const data = await res.json();
      setBills(data);
    } catch (err) {
      addToast("Failed to load bills", "error");
    } finally {
      setLoading(false);
    }
  }

  const total   = bills.length
  const soon    = bills.filter(b => b.status === "soon").length
  const overdue = bills.filter(b => b.status === "overdue").length
  const paid    = bills.filter(b => b.status === "paid").length

  const filteredBills = bills.filter(b => {
    if (filter === "all")     return true
    if (filter === "soon")    return b.status === "soon"
    if (filter === "overdue") return b.status === "overdue"
    if (filter === "paid")    return b.status === "paid"
    return true
  })

  function addToast(message, type) {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 3000)
  }

  async function handleAdd(form) {
    if (!form.name || !form.amount || !form.dueDate) {
      addToast("Please fill all fields", "error")
      return
    }
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}`
        },
        body: JSON.stringify({
          name: form.name,
          amount: parseFloat(form.amount),
          dueDate: form.dueDate,
          category: form.category || "Other",
          email: form.email || ""
        })
      });
      const data = await res.json();
      if (!res.ok) {
        addToast(data.error || "Failed to add bill", "error");
        return;
      }
      setBills(prev => [...prev, data.bill]);
      setShowModal(false);
      addToast(`${form.name} added!`, "success");
    } catch (err) {
      addToast("Server error", "error");
    }
  }

  async function markPaid(id) {
    try {
      const res = await fetch(`${API}/${id}/pay`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      if (!res.ok) return;
      setBills(prev => prev.map(b => b.id === id ? { ...b, status: "paid" } : b));
      addToast("Marked as paid!", "success");
    } catch (err) {
      addToast("Server error", "error");
    }
  }

  async function deleteBill(id) {
    try {
      const res = await fetch(`${API}/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      if (!res.ok) return;
      setBills(prev => prev.filter(b => b.id !== id));
      addToast("Bill deleted", "error");
    } catch (err) {
      addToast("Server error", "error");
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  }

  if (loading) {
    return (
      <div className="page" style={{ display:"flex", justifyContent:"center", alignItems:"center", height:"100vh" }}>
        <div style={{ color: "#7F5AF0", fontSize: "1.2rem" }}>Loading bills...</div>
      </div>
    );
  }

  return (
    <div className="page">

      <Navbar onAdd={() => setShowModal(true)} onLogout={handleLogout} />

      {showBanner && (
        <Banner soon={soon} overdue={overdue} onClose={() => setShowBanner(false)} />
      )}

      <div className="main">

        <div className="summary-grid">
          <div className="stat-card purple">
            <div className="stat-icon">📋</div>
            <div className="stat-label">Total Bills</div>
            <div className="stat-val">{total}</div>
            <div className="stat-sub">All tracked bills</div>
          </div>
          <div className="stat-card yellow">
            <div className="stat-icon">⏰</div>
            <div className="stat-label">Due Soon</div>
            <div className="stat-val">{soon}</div>
            <div className="stat-sub">Within 3 days</div>
          </div>
          <div className="stat-card red">
            <div className="stat-icon">🔥</div>
            <div className="stat-label">Overdue</div>
            <div className="stat-val">{overdue}</div>
            <div className="stat-sub">Needs attention</div>
          </div>
          <div className="stat-card green">
            <div className="stat-icon">✅</div>
            <div className="stat-label">Paid</div>
            <div className="stat-val">{paid}</div>
            <div className="stat-sub">This month</div>
          </div>
        </div>

        <div className="filter-row">
          <button className={`filter-btn ${filter === "all"     ? "active" : ""}`} onClick={() => setFilter("all")}>All</button>
          <button className={`filter-btn ${filter === "soon"    ? "active" : ""}`} onClick={() => setFilter("soon")}>Due Soon</button>
          <button className={`filter-btn ${filter === "overdue" ? "active" : ""}`} onClick={() => setFilter("overdue")}>Overdue</button>
          <button className={`filter-btn ${filter === "paid"    ? "active" : ""}`} onClick={() => setFilter("paid")}>Paid</button>
        </div>

        <div className="bills-list">
          {filteredBills.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🧾</div>
              <div className="empty-title">No bills here</div>
              <div className="empty-sub">
                {filter === "all" ? "Add your first bill to start tracking" : "No bills match this filter"}
              </div>
            </div>
          ) : (
            filteredBills.map((bill, i) => (
              <BillCard key={bill.id} bill={bill} index={i} onMarkPaid={markPaid} onDelete={deleteBill} />
            ))
          )}
        </div>

      </div>

      <button className="fab" onClick={() => setShowModal(true)}>+</button>

      {showModal && (
        <Modal onClose={() => setShowModal(false)} onAdd={handleAdd} />
      )}

      <div style={{ position:"fixed", bottom:"24px", left:"50%", transform:"translateX(-50%)", display:"flex", flexDirection:"column", gap:"8px", zIndex:9999 }}>
        {toasts.map(t => (
          <div key={t.id} style={{
            background: t.type === "success" ? "rgba(44,182,125,0.95)" : "rgba(255,77,109,0.95)",
            color:"white", padding:"10px 20px", borderRadius:"50px", fontSize:"0.85rem", fontWeight:500
          }}>
            {t.message}
          </div>
        ))}
      </div>

    </div>
  )
}

export default Dashboard