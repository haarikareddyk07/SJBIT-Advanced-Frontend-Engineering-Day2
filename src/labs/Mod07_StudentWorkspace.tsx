
import React, { useState } from "react";

const features = [
  {
    icon: "✧",
    title: "AI Learning Assistant",
    description: "Get intelligent learning support and study guidance.",
    color: "#7c3aed",
    background: "#f1eaff",
  },
  {
    icon: "▣",
    title: "Premium Resources",
    description: "Explore exclusive notes, tutorials and study materials.",
    color: "#2563eb",
    background: "#e9f2ff",
  },
  {
    icon: "⌘",
    title: "Project Workspace",
    description: "Organize projects and bring your creative ideas to life.",
    color: "#0891b2",
    background: "#e3f8fc",
  },
  {
    icon: "↗",
    title: "Career Insights",
    description: "Discover opportunities and plan your career journey.",
    color: "#059669",
    background: "#e5f8ef",
  },
  {
    icon: "◇",
    title: "Skill Development",
    description: "Build valuable skills through guided learning paths.",
    color: "#d97706",
    background: "#fff4df",
  },
  {
    icon: "◎",
    title: "Priority Support",
    description: "Get dedicated assistance whenever you need help.",
    color: "#db2777",
    background: "#fceaf3",
  },
];

export function Mod07_StudentWorkspace() {
  const [isPro, setIsPro] = useState(false);

  return (
    <div className="aurora-page">
      <style>{`
        .aurora-page {
          min-height: 100vh;
          box-sizing: border-box;
          padding: 35px 20px;
          background: #f4f6fc;
          color: #17213b;
          font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
        }

        .aurora-container {
          max-width: 1000px;
          margin: 0 auto;
        }

        .aurora-nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          flex-wrap: wrap;
          margin-bottom: 38px;
        }

        .aurora-brand {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .aurora-logo {
          height: 44px;
          width: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 13px;
          background: linear-gradient(135deg, #6555dc, #9277f7);
          color: white;
          font-size: 23px;
          font-weight: 800;
          box-shadow: 0 6px 18px #7461d833;
        }

        .aurora-badge {
          padding: 9px 15px;
          border-radius: 30px;
          background: #eeeaff;
          color: #6d50c9;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .aurora-hero {
          text-align: center;
          margin: 35px auto 30px;
        }

        .aurora-eyebrow {
          color: #7960d6;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 3px;
        }

        .aurora-title {
          font-size: clamp(30px, 5vw, 46px);
          line-height: 1.2;
          font-weight: 800;
          margin: 14px 0;
          color: #17213b;
        }

        .aurora-subtitle {
          max-width: 540px;
          margin: 0 auto;
          color: #73809a;
          font-size: 14px;
          line-height: 1.8;
        }

        .aurora-card {
          overflow: hidden;
          border: 1px solid #e2e7f1;
          border-radius: 24px;
          background: white;
          box-shadow: 0 18px 55px #26365c12;
        }

        .aurora-card-top {
          padding: 32px;
          background: linear-gradient(120deg, #f0edff, #edf5ff, #f7f2ff);
          border-bottom: 1px solid #e8e9f5;
        }

        .aurora-plan-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 15px;
        }

        .aurora-plan-label {
          color: #7259cf;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .aurora-price {
          font-size: 39px;
          font-weight: 800;
          color: #24254d;
          margin: 12px 0 4px;
        }

        .aurora-price span {
          font-size: 13px;
          font-weight: 500;
          color: #78829b;
        }

        .aurora-status {
          display: inline-block;
          padding: 9px 14px;
          border-radius: 30px;
          background: #e4f8ee;
          color: #168653;
          font-size: 11px;
          font-weight: 800;
        }

        .aurora-content {
          padding: 30px 32px 32px;
        }

        .aurora-section-heading {
          font-size: 19px;
          font-weight: 800;
          margin: 0;
          color: #1d2944;
        }

        .aurora-section-desc {
          color: #8490a5;
          font-size: 12px;
          margin: 7px 0 23px;
        }

        .aurora-feature-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
        }

        .aurora-feature {
          min-width: 0;
          border: 1px solid #e9edf5;
          border-radius: 16px;
          padding: 18px 15px;
          background: #ffffff;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .aurora-feature:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 25px #26365c12;
        }

        .aurora-feature-icon {
          height: 42px;
          width: 42px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 21px;
          margin-bottom: 15px;
        }

        .aurora-feature-title {
          font-size: 13px;
          font-weight: 800;
          color: #26314b;
          line-height: 1.5;
        }

        .aurora-feature-desc {
          color: #8490a5;
          font-size: 11px;
          line-height: 1.7;
          margin-top: 7px;
        }

        .aurora-button {
          width: 100%;
          border: none;
          border-radius: 13px;
          margin-top: 27px;
          padding: 16px;
          background: linear-gradient(100deg, #6853d6, #8870ed);
          color: white;
          font-size: 14px;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 8px 20px #7660d633;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .aurora-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 25px #7660d644;
        }

        .aurora-button.active {
          background: linear-gradient(100deg, #07885a, #16a879);
          box-shadow: 0 8px 20px #16a87933;
        }

        .aurora-footer {
          text-align: center;
          color: #98a2b5;
          font-size: 10px;
          letter-spacing: 1.5px;
          margin-top: 30px;
        }

        @media (max-width: 700px) {
          .aurora-page {
            padding: 22px 13px;
          }

          .aurora-card-top,
          .aurora-content {
            padding: 22px 17px;
          }

          .aurora-feature-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .aurora-hero {
            margin-top: 25px;
          }
        }

        @media (max-width: 420px) {
          .aurora-feature-grid {
            grid-template-columns: 1fr;
          }

          .aurora-plan-row {
            align-items: flex-start;
          }
        }
      `}</style>

      <div className="aurora-container">

        {/* HEADER */}
        <header className="aurora-nav">
          <div className="aurora-brand">
            <div className="aurora-logo">A</div>
            <div>
              <div style={{
                fontSize: "19px",
                fontWeight: 800,
                letterSpacing: "2px",
              }}>
                AURORA
              </div>
              <div style={{
                color: "#929bb0",
                fontSize: "9px",
                letterSpacing: "2px",
              }}>
                STUDENT MEMBERSHIP
              </div>
            </div>
          </div>

          <div className="aurora-badge">
            ✦ STUDENT PRO
          </div>
        </header>

        {/* HERO */}
        <section className="aurora-hero">
          <div className="aurora-eyebrow">
            UNLOCK YOUR POTENTIAL
          </div>

          <h1 className="aurora-title">
            More Than Learning.
            <br />
            A Better Way to Grow.
          </h1>

          <p className="aurora-subtitle">
            Your student journey deserves more. Discover a membership
            designed to help you learn, create and achieve more.
          </p>
        </section>

        {/* MEMBERSHIP CARD */}
        <main className="aurora-card">

          {/* MEMBERSHIP HEADER */}
          <section className="aurora-card-top">
            <div className="aurora-plan-row">
              <div>
                <div className="aurora-plan-label">
                  PREMIUM MEMBERSHIP
                </div>

                <h2 style={{
                  fontSize: "25px",
                  fontWeight: 800,
                  margin: "9px 0",
                  color: "#25284e",
                }}>
                  Student Pro
                </h2>

                <div className="aurora-price">
                  ₹499 <span>/ year</span>
                </div>

                <p style={{
                  fontSize: "12px",
                  color: "#7b849b",
                  margin: 0,
                }}>
                  Designed for ambitious students.
                </p>
              </div>

              <div className="aurora-status">
                ✦ {isPro ? "MEMBERSHIP ACTIVE" : "PREMIUM PLAN"}
              </div>
            </div>
          </section>

          {/* FEATURES */}
          <section className="aurora-content">
            <h3 className="aurora-section-heading">
              Everything You Need to Grow
            </h3>

            <p className="aurora-section-desc">
              Six powerful benefits to support your academic and professional journey.
            </p>

            <div className="aurora-feature-grid">
              {features.map((feature) => (
                <div className="aurora-feature" key={feature.title}>
                  <div
                    className="aurora-feature-icon"
                    style={{
                      color: feature.color,
                      background: feature.background,
                    }}
                  >
                    {feature.icon}
                  </div>

                  <div className="aurora-feature-title">
                    {feature.title}
                  </div>

                  <div className="aurora-feature-desc">
                    {feature.description}
                  </div>
                </div>
              ))}
            </div>

            {/* FULL WIDTH INTERACTIVE BUTTON */}
            <button
              className={`aurora-button ${isPro ? "active" : ""}`}
              onClick={() => setIsPro(!isPro)}
            >
              {isPro
                ? "✓ Membership Activated"
                : "Get Started with Pro  →"}
            </button>

            <p style={{
              textAlign: "center",
              color: "#9aa3b5",
              fontSize: "10px",
              marginTop: "14px",
            }}>
              {isPro
                ? "Your demo membership is now active."
                : "Explore your premium student experience."}
            </p>
          </section>
        </main>

        {/* FOOTER */}
        <footer className="aurora-footer">
          AURORA © 2026 · EMPOWERING THE NEXT GENERATION
        </footer>

      </div>
    </div>
  );
}
