import { useNavigate } from "react-router-dom";
import AuthModal from '../components/AuthModal'
import {useState} from 'react'

function Landing({ setModalType })  {
  const navigate = useNavigate();


  return (
    <div className="page">
      <div className="landing">
        {/* Logo */}
        <div className="logo-mark">✦ BILLSYNC</div>

        {/* Badge */}
        <div className="hero-badge">
          <span className="pulse-dot"></span>
          Smart Bill Management
        </div>

        {/* Headline */}
        <h1 className="hero-h1">
          Never Miss a<br />
          <span>Bill Again</span>
        </h1>

        {/* Subtext */}
        <p className="hero-sub">
          Track all your subscriptions and bills in one sleek dashboard.
          Get smart reminders before due dates hit.
        </p>

        {/* CTA buttons */}
         {/* BUTTONS */}
        <div className="cta-row">
          <button className="btn-primary" onClick={() => setModalType("signup")}>
  Create Account →
</button>

<button className="btn-ghost" onClick={() => setModalType("login")}>
  Login
</button>
       </div>

        {/* Preview card */}
        <div className="preview-card">
          <div className="preview-header">
            <span className="preview-title">UPCOMING BILLS</span>
            <span className="badge badge-soon">2 Due Soon</span>
          </div>
          <div className="preview-bills">
            {/* Spotify */}
            <div className="preview-bill">
              <div className="bill-info">
                <div className="bill-icon" style={{ background: "rgba(255,78,205,0.12)" }}>🎵</div>
                <div>
                  <div className="bill-name-sm">Spotify Premium</div>
                  <div className="bill-cat">Entertainment</div>
                </div>
              </div>
              <div className="bill-right">
                <span className="amount-sm">₹199</span>
                <span className="badge badge-soon">Due Soon</span>
              </div>
            </div>

            {/* Electricity */}
            <div className="preview-bill">
              <div className="bill-info">
                <div className="bill-icon" style={{ background: "rgba(0,194,255,0.12)" }}>⚡</div>
                <div>
                  <div className="bill-name-sm">Electricity Bill</div>
                  <div className="bill-cat">Utilities</div>
                </div>
              </div>
              <div className="bill-right">
                <span className="amount-sm">₹1,450</span>
                <span className="badge badge-overdue">Overdue</span>
              </div>
            </div>

            {/* iCloud */}
            <div className="preview-bill">
              <div className="bill-info">
                <div className="bill-icon" style={{ background: "rgba(127,90,240,0.12)" }}>☁️</div>
                <div>
                  <div className="bill-name-sm">iCloud Storage</div>
                  <div className="bill-cat">Cloud</div>
                </div>
              </div>
              <div className="bill-right">
                <span className="amount-sm">₹75</span>
                <span className="badge badge-paid">Paid</span>
              </div>
            </div>
          </div>
        </div>

        {/* Feature pills */}
        <div className="features">
          <div className="feat"><span className="feat-icon">🔔</span> Smart email reminders</div>
          <div className="feat"><span className="feat-icon">📊</span> Live status tracking</div>
          <div className="feat"><span className="feat-icon">⚡</span> Instant notifications</div>
        </div>
      </div>
    </div>
  );
}

export default Landing;