import React from "react";

export default function Aboutus() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #1e1e2f, #3a0ca3)",
        color: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px",
      }}
    >
      <div
        style={{
          maxWidth: "800px",
          background: "rgba(255,255,255,0.05)",
          backdropFilter: "blur(10px)",
          borderRadius: "16px",
          padding: "30px",
          boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
        }}
      >
        <h1
          style={{
            fontSize: "36px",
            marginBottom: "20px",
            textAlign: "center",
          }}
        >
          About Us
        </h1>

        <p style={{ lineHeight: "1.7", marginBottom: "20px" }}>
          Welcome to our platform — designed to help students stay
          organized, focused, and consistent in their academic journey.
        </p>

        <p style={{ lineHeight: "1.7", marginBottom: "20px" }}>
          Our goal is to simplify the way you plan, track, and achieve your goals.
          We understand the challenges of managing time, staying disciplined, and
          balancing multiple tasks, which is why we’ve built a platform that brings
          structure and clarity to your daily routine. Whether you're preparing for
          exams, managing assignments, or trying to build better study habits, our
          tools are here to support you every step of the way.
        </p>

        <p style={{ lineHeight: "1.7", marginBottom: "20px" }}>
          We aim to create an experience that is intuitive, efficient, and motivating,
          helping users make smarter decisions about their time and progress. With
          continuous improvements and user-focused design, we strive to evolve
          alongside the needs of our users.
        </p>

        <div style={{ marginTop: "30px", textAlign: "center" }}>
          <h3 style={{ marginBottom: "10px" }}>Created by</h3>
          <p><b>--Piyush Bajpai--</b></p>
          <p><b>--Anshuman Sabat--</b></p>
          <p><b>--Aashish Kumar--</b></p>
        </div>
      </div>
    </div>
  );
}
