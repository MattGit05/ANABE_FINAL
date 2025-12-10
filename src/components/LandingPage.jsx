import React from "react";
import "./LandingPage.css";
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      <header className="header">
        <h2 className="logo">Eventify</h2>
        <div className="nav-buttons">
          <button className="btn-login" onClick={() => navigate("/login")}>
            Login
          </button>
          <button className="btn-signup" onClick={() => navigate("/signup")}>
            Sign Up
          </button>
        </div>
      </header>

      <section className="hero">
        <h1>Plan Events Effortlessly With Eventify</h1>
        <p>
          Organize events, manage schedules, chat with users, and generate
          QR-coded entries — all in one powerful platform.
        </p>
        <button className="cta" onClick={() => navigate("/planner")}>
          Get Started
        </button>
      </section>

      <section className="features">
        <h2>Why Choose Eventify?</h2>

        <div className="feature-list">
          <div className="feature-box">
            <h3>📅 Smart Event Management</h3>
            <p>Create, update, and manage events easily.</p>
          </div>

          <div className="feature-box">
            <h3>💬 Real-Time Messaging</h3>
            <p>Chat with participants instantly.</p>
          </div>

          <div className="feature-box">
            <h3>🎟 QR Code Check-In</h3>
            <p>Auto-generate QR codes for attendance.</p>
          </div>

          <div className="feature-box">
            <h3>📊 Analytics Dashboard</h3>
            <p>View insights & participant trends.</p>
          </div>

          <div className="feature-box">
            <h3>🔒 Secure & Reliable</h3>
            <p>Safe authentication and data protection.</p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>© 2025 Eventify — Advanced Event Planner</p>
      </footer>
    </div>
  );
}
