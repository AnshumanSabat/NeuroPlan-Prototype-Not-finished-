import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const cardStyle = {
  minHeight: "100vh",
  background: "linear-gradient(135deg, #1e1e2f, #3a0ca3)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  color: "white",
};

const boxStyle = {
  width: "350px",
  background: "rgba(255,255,255,0.08)",
  backdropFilter: "blur(12px)",
  boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
};

const inputClass = "form-control bg-transparent text-white";
const btnStyle = { borderRadius: "20px" };

const globalCSS = `
  input::placeholder { color: rgba(255,255,255,0.6); }
  input:focus {
    background: transparent !important;
    color: white !important;
    box-shadow: none !important;
    border-color: white;
  }
  label { color: rgba(255,255,255,0.85); font-size: 14px; }
`;

export function Signin() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find((u) => u.email === form.email && u.password === form.password);

    if (!user) {
      setError("Invalid email or password.");
      return;
    }

    localStorage.setItem("loggedInUser", JSON.stringify(user));
navigate("/", { replace: true });
window.location.reload();
  };

  return (
    <div style={cardStyle}>
      <style>{globalCSS}</style>
      <div className="p-5 rounded-4" style={boxStyle}>
        <h2 className="text-center mb-1 fw-bold">Welcome Back</h2>
        <p className="text-center mb-4" style={{ fontSize: "13px", opacity: 0.55 }}>
          Sign in to your account
        </p>

        {error && (
          <div className="alert alert-danger py-2 text-center" style={{ fontSize: "14px" }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>Email</label>
            <input type="email" className={inputClass} name="email" placeholder="you@example.com" value={form.email} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label>Password</label>
            <input type="password" className={inputClass} name="password" placeholder="Your password" value={form.password} onChange={handleChange} required />
          </div>
          <div className="text-end mb-2">
            <Link to="/forgot-password" className="text-white" style={{ fontSize: "13px" }}>
              Forgot password?
            </Link>
          </div>
          <button type="submit" className="btn btn-light w-100 mt-2 fw-semibold" style={btnStyle}>
            Sign In
          </button>
        </form>

        <p className="text-center mt-3" style={{ fontSize: "14px" }}>
          Don't have an account?{" "}
          <Link to="/signup" className="text-white fw-bold">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}
