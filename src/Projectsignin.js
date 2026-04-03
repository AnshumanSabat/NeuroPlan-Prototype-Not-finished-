
    import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export default function Projectsignin() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("user", JSON.stringify(form));
    console.log(form); 
   navigate("/");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #1e1e2f, #3a0ca3)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
      }}
    >
      <div
        className="p-5 rounded-4"
        style={{
          width: "350px",
          background: "rgba(255,255,255,0.08)",
          backdropFilter: "blur(12px)",
          boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
        }}
      >
        <h2 className="text-center mb-4 fw-bold">Create Account 🚀</h2>

        <form onSubmit={handleSubmit}>
          {/* NAME */}
          <div className="mb-3">
            <label>Name</label>
            <input
              type="text"
              className="form-control bg-transparent text-white"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          {/* EMAIL */}
          <div className="mb-3">
            <label>Email</label>
            <input
              type="email"
              className="form-control bg-transparent text-white"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* PASSWORD */}
          <div className="mb-3">
            <label>Password</label>
            <input
              type="password"
              className="form-control bg-transparent text-white"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="btn btn-light w-100 mt-3 fw-semibold"
            style={{ borderRadius: "20px" }}
          >
            Sign Up
          </button>
        </form>

        {/* SIGN IN LINK */}
        <p className="text-center mt-3">
          Already have an account?{" "}
          <Link to="/signin" className="text-white fw-bold">
            Sign In
          </Link>
        </p>
      </div>

      {/* STYLE */}
      <style>
        {`
          input::placeholder {
            color: rgba(255,255,255,0.6);
          }

          input:focus {
            background: transparent !important;
            color: white !important;
            box-shadow: none !important;
            border-color: white;
          }
        `}
      </style>
    </div>
  );
}
