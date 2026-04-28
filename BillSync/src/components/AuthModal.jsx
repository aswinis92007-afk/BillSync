import { useState } from "react";
import "./AuthModal.css";
import { useNavigate } from 'react-router-dom';

function AuthModal({ type, onClose, onSuccess }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (type === "signup") {
      if (!form.username.trim()) return "Username is required";
      if (!/^[A-Za-z\s]+$/.test(form.username))
        return "Username should contain only letters";
    }
    if (!form.email.trim()) return "Email is required";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return "Enter a valid email";
    if (!form.password) return "Password is required";
    if (form.password.length < 6) return "Password must be at least 6 characters";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setError("");
    setLoading(true);

    try {
      const url =
        type === "signup"
          ? "http://localhost:5000/api/auth/signup"
          : "http://localhost:5000/api/auth/login";

      const body =
        type === "signup"
          ? { username: form.username, email: form.email, password: form.password }
          : { email: form.email, password: form.password };

      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Something went wrong");
        setLoading(false);
        return;
      }

      if (type === "login") {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
      }

      setLoading(false);
      onSuccess();

    } catch (err) {
      setError("Cannot connect to server. Make sure backend is running.");
      setLoading(false);
    }
  };

  return (
    <div className="authx-overlay">
      <div className="authx-card">
        <div className="authx-head">
          <h2>{type === "signup" ? "Create Account" : "Login"}</h2>
          <button className="authx-close" onClick={onClose}>✕</button>
        </div>

        <form className="authx-form" onSubmit={handleSubmit}>
          {type === "signup" && (
            <div className="authx-field">
              <label>Username</label>
              <input
                name="username"
                value={form.username}
                onChange={handleChange}
                placeholder="Your name"
              />
            </div>
          )}

          <div className="authx-field">
            <label>Email</label>
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
            />
          </div>

          <div className="authx-field">
            <label>Password</label>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
            />
          </div>

          {error && <div className="authx-error">{error}</div>}

          <div className="authx-actions">
            <button type="button" className="authx-btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="authx-btn-primary" disabled={loading}>
              {loading
                ? "Please wait..."
                : type === "signup"
                ? "Create Account ✓"
                : "Login →"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AuthModal;