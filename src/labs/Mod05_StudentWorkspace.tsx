
import React, { useState } from "react";

type Status = "loading" | "empty" | "error" | "success";

type Scholarship = {
  id: number;
  name: string;
  organization: string;
  amount: string;
  deadline: string;
  category: string;
};

const scholarships: Scholarship[] = [
  {
    id: 1,
    name: "National Merit Scholarship",
    organization: "Government of India",
    amount: "₹25,000",
    deadline: "30 December 2026",
    category: "MERIT BASED",
  },
  {
    id: 2,
    name: "Future Innovators Grant",
    organization: "Infosys Foundation",
    amount: "₹40,000",
    deadline: "15 January 2027",
    category: "TECHNOLOGY",
  },
  {
    id: 3,
    name: "Bright Minds Scholarship",
    organization: "Tata Education Trust",
    amount: "₹30,000",
    deadline: "20 January 2027",
    category: "ACADEMIC",
  },
];

export function Mod05_StudentWorkspace() {
  const [status, setStatus] = useState<Status>("success");
  const [data, setData] = useState<Scholarship[]>(scholarships);

  const loading = () => setStatus("loading");

  const loadEmpty = () => {
    setStatus("loading");
    setTimeout(() => {
      setData([]);
      setStatus("empty");
    }, 900);
  };

  const loadError = () => {
    setStatus("loading");
    setTimeout(() => setStatus("error"), 900);
  };

  const loadSuccess = () => {
    setStatus("loading");
    setTimeout(() => {
      setData(scholarships);
      setStatus("success");
    }, 1000);
  };

  const retry = () => loadSuccess();

  return (
    <div style={{
      minHeight: "100vh",
      background: "#080e1b",
      color: "#e5edf9",
      fontFamily: "Arial, sans-serif",
      padding: "30px",
    }}>
      <style>{`
        * { box-sizing: border-box; }
        @keyframes shimmer {
          0% { background-position: -500px 0; }
          100% { background-position: 500px 0; }
        }
        .skeleton {
          height: 125px;
          margin: 15px 0;
          border-radius: 14px;
          background: linear-gradient(90deg,#17253a 25%,#263b57 50%,#17253a 75%);
          background-size: 1000px 100%;
          animation: shimmer 1.5s infinite linear;
        }
        .scholarship-card {
          background: #111e31;
          border: 1px solid #233650;
          border-radius: 15px;
          padding: 22px;
          margin-top: 16px;
          transition: transform .2s, border-color .2s;
        }
        .scholarship-card:hover {
          transform: translateY(-3px);
          border-color: #3688ef;
        }
        .action-button {
          border: 1px solid #2d4a6d;
          background: #142943;
          color: #dcecff;
          border-radius: 8px;
          padding: 11px 16px;
          cursor: pointer;
          font-weight: 600;
          margin: 5px;
        }
        .action-button:hover { background: #20436c; }
        .primary-button {
          background: #2879e8;
          border-color: #2879e8;
          color: white;
        }
        .primary-button:hover { background: #1764cb; }
        .stat-card {
          flex: 1 1 170px;
          background: #111e31;
          border: 1px solid #233650;
          padding: 20px;
          border-radius: 14px;
        }
        @media(max-width:600px) {
          .main-content { padding: 18px !important; }
        }
      `}</style>

      {/* Sidebar and main layout */}
      <div style={{
        maxWidth: "1250px",
        margin: "auto",
      }}>
        {/* Header */}
        <header style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "15px",
          borderBottom: "1px solid #1e3048",
          paddingBottom: "23px",
        }}>
          <div>
            <div style={{
              color: "#55a5ff",
              fontSize: "12px",
              letterSpacing: "3px",
              fontWeight: "bold",
            }}>
              STUDENT OPPORTUNITY PLATFORM
            </div>
            <h1 style={{ margin: "8px 0", fontSize: "30px" }}>
              SCHOLAR<span style={{ color: "#4196ff" }}>LY</span>
            </h1>
          </div>

          <div style={{
            background: "#142943",
            border: "1px solid #29496d",
            padding: "10px 16px",
            borderRadius: "9px",
            color: "#9fc9ff",
            fontSize: "13px",
          }}>
            STUDENT PORTAL &nbsp; / &nbsp; 2026
          </div>
        </header>

        {/* Welcome */}
        <section style={{ margin: "32px 0 25px" }}>
          <p style={{
            color: "#55a5ff",
            fontSize: "12px",
            letterSpacing: "2px",
            fontWeight: "bold",
          }}>
            OVERVIEW
          </p>
          <h2 style={{ fontSize: "27px", margin: "8px 0" }}>
            Scholarship Dashboard
          </h2>
          <p style={{ color: "#879bb5", fontSize: "14px" }}>
            Explore financial opportunities and take the next step in your academic journey.
          </p>
        </section>

        {/* Statistics */}
        <div style={{
          display: "flex",
          gap: "15px",
          flexWrap: "wrap",
        }}>
          <div className="stat-card">
            <p style={{ color: "#8298b4", fontSize: "12px" }}>TOTAL PROGRAMS</p>
            <h2 style={{ color: "#60a5fa", fontSize: "29px", margin: "8px 0" }}>03</h2>
            <small style={{ color: "#7186a1" }}>Listed opportunities</small>
          </div>

          <div className="stat-card">
            <p style={{ color: "#8298b4", fontSize: "12px" }}>TOTAL FUNDING</p>
            <h2 style={{ color: "#4adea5", fontSize: "29px", margin: "8px 0" }}>₹95K</h2>
            <small style={{ color: "#7186a1" }}>Across listed programs</small>
          </div>

          <div className="stat-card">
            <p style={{ color: "#8298b4", fontSize: "12px" }}>PORTAL STATUS</p>
            <h2 style={{
              color: status === "error" ? "#fb7185" : "#4adea5",
              fontSize: "21px",
              margin: "12px 0",
            }}>
              {status === "error" ? "Attention Required" : status === "loading" ? "Loading..." : "Operational"}
            </h2>
            <small style={{ color: "#7186a1" }}>Current interface state</small>
          </div>
        </div>

        {/* Testing controls */}
        <section style={{
          background: "#111e31",
          border: "1px solid #233650",
          borderRadius: "15px",
          padding: "22px",
          marginTop: "25px",
        }}>
          <h3 style={{ marginTop: 0 }}>API State Simulator</h3>
          <p style={{ color: "#8298b4", fontSize: "13px" }}>
            Test how the application responds to different data conditions.
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
            <button className="action-button" onClick={loading}>
              01 / Loading
            </button>
            <button className="action-button" onClick={loadEmpty}>
              02 / Empty
            </button>
            <button className="action-button" onClick={loadError}>
              03 / Error
            </button>
            <button className="action-button primary-button" onClick={loadSuccess}>
              04 / Success
            </button>
          </div>
        </section>

        {/* Scholarship content */}
        <main style={{ marginTop: "32px" }}>
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
          }}>
            <div>
              <h2 style={{ marginBottom: "6px" }}>Available Scholarships</h2>
              <p style={{ color: "#8298b4", fontSize: "13px" }}>
                Funding opportunities for students
              </p>
            </div>
            <span style={{
              color: "#60a5fa",
              fontSize: "12px",
              background: "#142943",
              padding: "8px 12px",
              borderRadius: "7px",
            }}>
              {status.toUpperCase()}
            </span>
          </div>

          {status === "loading" && (
            <div>
              <div className="skeleton" />
              <div className="skeleton" />
              <div className="skeleton" />
            </div>
          )}

          {status === "empty" && (
            <div style={{
              textAlign: "center",
              background: "#111e31",
              border: "1px solid #233650",
              borderRadius: "15px",
              padding: "55px 20px",
              marginTop: "18px",
            }}>
              <div style={{ fontSize: "38px", color: "#60a5fa" }}>◇</div>
              <h2>No Opportunities Available</h2>
              <p style={{ color: "#8298b4" }}>
                Nothing posted yet. New scholarship notices will appear here.
              </p>
              <button className="action-button primary-button" onClick={loadSuccess}>
                Reload Opportunities
              </button>
            </div>
          )}

          {status === "error" && (
            <div style={{
              textAlign: "center",
              background: "#241923",
              border: "1px solid #713344",
              borderRadius: "15px",
              padding: "45px 20px",
              marginTop: "18px",
            }}>
              <div style={{ fontSize: "35px", color: "#fb7185" }}>!</div>
              <h2 style={{ color: "#fda4af" }}>Unable to Fetch Data</h2>
              <p style={{ color: "#c49aa5" }}>
                The request could not be completed. Please try again.
              </p>
              <button
                className="action-button"
                style={{ background: "#be3454", borderColor: "#be3454" }}
                onClick={retry}
              >
                ↻ Retry Now
              </button>
            </div>
          )}

          {status === "success" && data.length > 0 && (
            <div>
              {data.map((item) => (
                <div className="scholarship-card" key={item.id}>
                  <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "15px",
                  }}>
                    <div>
                      <span style={{
                        color: "#60a5fa",
                        background: "#142943",
                        padding: "6px 10px",
                        borderRadius: "5px",
                        fontSize: "10px",
                        letterSpacing: "1px",
                      }}>
                        {item.category}
                      </span>
                      <h3 style={{ margin: "15px 0 7px", fontSize: "18px" }}>
                        {item.name}
                      </h3>
                      <p style={{ color: "#8298b4", fontSize: "13px" }}>
                        {item.organization}
                      </p>
                    </div>

                    <div style={{ textAlign: "right" }}>
                      <small style={{ color: "#8298b4" }}>AWARD AMOUNT</small>
                      <h2 style={{
                        color: "#4adea5",
                        fontSize: "25px",
                        margin: "8px 0",
                      }}>
                        {item.amount}
                      </h2>
                    </div>
                  </div>

                  <div style={{
                    borderTop: "1px solid #263951",
                    marginTop: "16px",
                    paddingTop: "15px",
                    display: "flex",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    alignItems: "center",
                    gap: "12px",
                  }}>
                    <span style={{ color: "#8298b4", fontSize: "12px" }}>
                      APPLICATION DEADLINE: {item.deadline}
                    </span>
                    <button
                      className="action-button primary-button"
                      onClick={() => alert("Details for " + item.name)}
                    >
                      View Details →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>

        <footer style={{
          borderTop: "1px solid #1e3048",
          textAlign: "center",
          padding: "25px 0",
          marginTop: "45px",
          color: "#647994",
          fontSize: "11px",
          letterSpacing: "1px",
        }}>
          SCHOLARLY · STUDENT FUNDING PORTAL · 2026
        </footer>
      </div>
    </div>
  );
}
