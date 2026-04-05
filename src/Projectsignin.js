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

export function Projectsignin() {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords don't match.");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.find((u) => u.email === form.email)) {
      setError("An account with this email already exists.");
      return;
    }

    users.push({ name: form.name, email: form.email, password: form.password });
    localStorage.setItem("users", JSON.stringify(users));
    navigate("/signin");
  };

  return (
    <div style={cardStyle}>
      <style>{globalCSS}</style>
      <div className="p-5 rounded-4" style={boxStyle}>
        <h2 className="text-center mb-4 fw-bold">Create Account</h2>

        {error && <div className="alert alert-danger py-2 text-center" style={{ fontSize: "14px" }}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3"><label>Name</label>
            <input type="text" className={inputClass} name="name" value={form.name} onChange={handleChange} required />
          </div>
          <div className="mb-3"><label>Email</label>
            <input type="email" className={inputClass} name="email" value={form.email} onChange={handleChange} required />
          </div>
          <div className="mb-3"><label>Password</label>
            <input type="password" className={inputClass} name="password" value={form.password} onChange={handleChange} required />
          </div>
          <div className="mb-3"><label>Confirm Password</label>
            <input type="password" className={inputClass} name="confirmPassword" value={form.confirmPassword} onChange={handleChange} required />
          </div>
          <button type="submit" className="btn btn-light w-100 mt-3 fw-semibold" style={btnStyle}>Sign Up</button>
        </form>

        <p className="text-center mt-3" style={{ fontSize: "14px" }}>
          Already have an account?{" "}
          <Link to="/signin" className="text-white fw-bold">Sign In</Link>
        </p>
      </div>
    </div>
  );
}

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
    navigate("/");
  };

  return (
    <div style={cardStyle}>
      <style>{globalCSS}</style>
      <div className="p-5 rounded-4" style={boxStyle}>
        <h2 className="text-center mb-4 fw-bold">Welcome Back</h2>

        {error && <div className="alert alert-danger py-2 text-center" style={{ fontSize: "14px" }}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3"><label>Email</label>
            <input type="email" className={inputClass} name="email" value={form.email} onChange={handleChange} required />
          </div>
          <div className="mb-3"><label>Password</label>
            <input type="password" className={inputClass} name="password" value={form.password} onChange={handleChange} required />
          </div>
          <div className="text-end mb-2">
            <Link to="/forgot-password" className="text-white" style={{ fontSize: "13px" }}>Forgot password?</Link>
          </div>
          <button type="submit" className="btn btn-light w-100 mt-2 fw-semibold" style={btnStyle}>Sign In</button>
        </form>

        <p className="text-center mt-3" style={{ fontSize: "14px" }}>
          Don't have an account?{" "}
          <Link to="/signup" className="text-white fw-bold">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}

export function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (newPassword !== confirmPassword) {
      setError("Passwords don't match.");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const userIndex = users.findIndex((u) => u.email === email);

    if (userIndex === -1) {
      setError("No account found with that email.");
      return;
    }

    users[userIndex].password = newPassword;
    localStorage.setItem("users", JSON.stringify(users));
    setMessage("Password updated! You can now sign in.");
  };

  return (
    <div style={cardStyle}>
      <style>{globalCSS}</style>
      <div className="p-5 rounded-4" style={boxStyle}>
        <h2 className="text-center mb-2 fw-bold">Reset Password</h2>
        <p className="text-center mb-4" style={{ fontSize: "14px", opacity: 0.7 }}>Enter your email and choose a new password.</p>

        {error && <div className="alert alert-danger py-2 text-center" style={{ fontSize: "14px" }}>{error}</div>}
        {message && (
          <div className="alert alert-success py-2 text-center" style={{ fontSize: "14px" }}>
            {message}{" "}
            <Link to="/signin" className="fw-bold" style={{ color: "#0f5132" }}>Sign in</Link>
          </div>
        )}

        {!message && (
          <form onSubmit={handleSubmit}>
            <div className="mb-3"><label>Email</label>
              <input type="email" className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="mb-3"><label>New Password</label>
              <input type="password" className={inputClass} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
            </div>
            <div className="mb-3"><label>Confirm New Password</label>
              <input type="password" className={inputClass} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
            </div>
            <button type="submit" className="btn btn-light w-100 mt-2 fw-semibold" style={btnStyle}>Reset Password</button>
          </form>
        )}

        <p className="text-center mt-3" style={{ fontSize: "14px" }}>
          <Link to="/signin" className="text-white fw-bold">Back to Sign In</Link>
        </p>
      </div>
    </div>
  );
}

export function Home() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("loggedInUser") || "null");

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/signin");
  };

  return (
    <div style={cardStyle}>
      <style>{globalCSS}</style>
      <div className="p-5 rounded-4 text-center" style={boxStyle}>
        <h2 className="fw-bold mb-2">Hey, {user?.name || "there"}!</h2>
        <p style={{ opacity: 0.7, fontSize: "14px" }}>Signed in as {user?.email}</p>
        <button onClick={handleLogout} className="btn btn-light mt-3 fw-semibold px-4" style={btnStyle}>Log Out</button>
      </div>
    </div>
  );
}
