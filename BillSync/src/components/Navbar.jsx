import { useNavigate } from "react-router-dom";

function Navbar({ onAdd, onLogout }) {
  return (
    <nav className="navbar">
      <div className="nav-logo">✦ BillSync</div>
      <div className="nav-right">
        <button className="nav-btn" onClick={onLogout}>Logout</button>
        <button className="nav-btn" onClick={onAdd}>+ Add Bill</button>
      </div>
    </nav>
  );
}

export default Navbar;