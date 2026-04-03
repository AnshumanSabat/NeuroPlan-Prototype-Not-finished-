import React from "react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Home() {
  const [user, setUser] = useState(null);

useEffect(() => {
  const storedUser = JSON.parse(localStorage.getItem("user"));
  if (storedUser) {
    setUser(storedUser);
  }
}, []);
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #1e1e2f, #3a0ca3)",
        color: "white",
      }}
    >
  
      <nav
        className="navbar navbar-expand-lg navbar-dark px-4 sticky-top"
        style={{
          background: "rgba(0,0,0,0.2)",
          backdropFilter: "blur(10px)",
        }}
      >
        <span className="navbar-brand fw-bold"><b>NeuroPlan</b></span>

        <div className="ms-auto">
          <a href="#features" className="nav-link d-inline text-white mx-3">
            Features
          </a>
          <a href="#stats" className="nav-link d-inline text-white mx-3">
            Stats
          </a>
         {user? (
  <div className="text-white d-flex align-items-center gap-3">
    <span>✅ Signed in</span>
    <span className="fw-bold">Hi, {user.name} 👋</span>
    <button
  className="btn btn-sm btn-outline-light"
  onClick={() => {
    localStorage.removeItem("user");
    window.location.reload();
  }}
>
  Logout
</button>
  </div>
) : (
  <Link to="/signin">
    <button className="btn btn-light rounded-pill px-3">
      Sign In
    </button>
  </Link>
)}
        </div>
      </nav>

      {/* HERO */}
      <section className="container text-center py-5">
        <h1 className="display-2 fw-bold mb-3">
         From Thoughts to Action
        </h1>

        <p
          className="lead mb-4"
          style={{ maxWidth: "600px", margin: "auto" }}
        >
          Your all-in-one solution to manage subjects, tasks, and deadlines with ease.
        </p>

        <Link to="/planner">
          <button className="btn btn-light btn-lg px-4 py-2 rounded-pill fw-semibold">
            Get Started 🔥
          </button>
        </Link>
      </section>

    
      <section id="features" className="container py-5">
        <h2 className="text-center mb-5"><i>Plan like a hero. Execute like a legend</i>😎</h2>

        <div className="row g-4">
          {[
            ["📘", "Manage Subjects", "Keep all subjects organized in one place"],
            ["📝", "Task Tracking", "Track assignments and daily study goals"],
            ["⏰", "Deadlines", "Never miss submissions again"],
            ["📊", "Smart Planning", "Boost productivity with structured planning"],
            ["🎯", "Focus Mode", "Stay distraction-free"],
            ["⚡", "Fast & Simple", "Clean and easy to use interface"],
          ].map((item, index) => (
            <div className="col-md-4" key={index}>
              <div className="p-4 h-100 rounded-4 feature-card text-center">
                <h1>{item[0]}</h1>
                <h4>{item[1]}</h4>
                <p>{item[2]}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      
      <section id="stats" className="container py-5 text-center">
        <h2 className="mb-5">Everybody,s Favourite</h2>

        <div className="row">
          <div className="col-md-4">
            <h1 className="fw-bold">10K+</h1>
            <p>Tasks Managed</p>
          </div>

          <div className="col-md-4">
            <h1 className="fw-bold">95%</h1>
            <p>Productivity Boost</p>
          </div>

          <div className="col-md-4">
            <h1 className="fw-bold">24/7</h1>
            <p>Accessibility</p>
          </div>
        </div>
      </section>
      <footer className="text-center py-4" style={{ opacity: 0.7 }}>
        <p>© 2026 Study Planner | Made for students 🚀</p>
      </footer>
      <style>
        {`
          html {
            scroll-behavior: smooth;
          }
          section {
            scroll-margin-top: 90px;
          }

          .feature-card {
            background: rgba(255,255,255,0.08);
            backdrop-filter: blur(10px);
            transition: 0.3s;
            box-shadow: 0 4px 20px rgba(0,0,0,0.2);
          }

          .feature-card:hover {
            transform: translateY(-10px) scale(1.02);
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
          }

          .nav-link:hover {
            opacity: 0.7;
          }
        `}
      </style>
    </div>
  );
}