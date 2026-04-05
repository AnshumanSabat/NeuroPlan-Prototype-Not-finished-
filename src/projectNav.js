import React from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("loggedInUser") || "null");

  const handleLogout = () => {
  localStorage.removeItem("loggedInUser");
  navigate("/signin", { replace: true });
  window.location.reload();}
  const aboutus = () =>{
    navigate ("/aboutus");
   }
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        width: "100%",
        padding: "10px 20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "rgba(0,0,0,0.3)",
        backdropFilter: "blur(10px)",
        color: "white",
        zIndex: 1000,
      }}
    >
      <h5
  onClick={() => navigate("/")}
  style={{
    margin: 0,
    cursor: "pointer"
  }}
><b> NeuroPlan</b>
</h5>

      {user ? (
        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          <span>Hey, {user.name} 👋</span>
          <button
            onClick={handleLogout}
            style={{
              border: "none",
              padding: "5px 12px",
              borderRadius: "10px",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
           <button
            onClick={aboutus}
            style={{
              border: "none",
              padding: "5px 12px",
              borderRadius: "10px",
              cursor: "pointer",
              background: "none",
              color: "white",
            }}
          >
          About us?
          </button>
        </div>
      ) : (
        <button
          onClick={() => navigate("/signin")}
          style={{
            border: "none",
            padding: "5px 12px",
            borderRadius: "10px",
            cursor: "pointer",
          }}
        >
          Sign In
        </button>
      )}
    </div>
  );
}
