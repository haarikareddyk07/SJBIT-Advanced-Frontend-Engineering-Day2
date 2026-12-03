
import React, { useState } from "react";

type Device = "phone" | "tablet" | "laptop";

const courses = [
  {
    number: "01",
    title: "React Development",
    category: "FRONTEND ENGINEERING",
    description: "Build modern interactive websites using components, hooks and state.",
    duration: "4 Weeks",
    level: "Beginner",
    icon: "⚛",
    color: "#22d3ee",
  },
  {
    number: "02",
    title: "Artificial Intelligence",
    category: "INTELLIGENT TECHNOLOGY",
    description: "Explore machine learning and the future of intelligent systems.",
    duration: "6 Weeks",
    level: "Advanced",
    icon: "✧",
    color: "#c084fc",
  },
  {
    number: "03",
    title: "Cloud Computing",
    category: "CLOUD TECHNOLOGY",
    description: "Understand cloud infrastructure, storage and deployment.",
    duration: "5 Weeks",
    level: "Intermediate",
    icon: "☁",
    color: "#60a5fa",
  },
  {
    number: "04",
    title: "Cyber Security",
    category: "DIGITAL SECURITY",
    description: "Discover network protection and modern security practices.",
    duration: "5 Weeks",
    level: "Intermediate",
    icon: "⬡",
    color: "#34d399",
  },
];

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    width: "100%",
    background: "#080b16",
    color: "#f8fafc",
    padding: "35px 20px",
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    boxSizing: "border-box",
  },
  container: {
    maxWidth: "1120px",
    margin: "0 auto",
  },
  logo: {
    width: "43px",
    height: "43px",
    borderRadius: "13px",
    background: "linear-gradient(135deg,#8b5cf6,#4f46e5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "22px",
    fontWeight: 800,
    boxShadow: "0 5px 25px #7c3aed44",
  },
  panel: {
    background: "#12182a",
    border: "1px solid #27314b",
    borderRadius: "18px",
    padding: "20px",
    marginBottom: "30px",
  },
};

export function Mod08_StudentWorkspace() {
  const [device, setDevice] = useState<"phone" | "tablet" | "laptop">("phone");

  const deviceOptions = [
    { id: "phone" as Device, label: "Phone", icon: "📱", width: "360px", count: 1 },
    { id: "tablet" as Device, label: "Tablet", icon: "📟", width: "768px", count: 2 },
    { id: "laptop" as Device, label: "Laptop", icon: "💻", width: "1024px", count: 3 },
  ];

  const activeDevice = deviceOptions.find((item) => item.id === device)!;

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        {/* NAVIGATION */}
        <header style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "15px",
          borderBottom: "1px solid #263047",
          paddingBottom: "22px",
          marginBottom: "42px",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "13px" }}>
            <div style={styles.logo}>O</div>
            <div>
              <div style={{ fontSize: "19px", fontWeight: 800, letterSpacing: "3px" }}>
                OBSIDIAN
              </div>
              <div style={{ color: "#8994ac", fontSize: "9px", letterSpacing: "3px" }}>
                LEARNING ECOSYSTEM
              </div>
            </div>
          </div>

          <span style={{
            background: "#211b3c",
            color: "#c4b5fd",
            padding: "9px 15px",
            borderRadius: "30px",
            fontSize: "11px",
            letterSpacing: "1px",
          }}>
            SJBIT STUDENT PORTAL
          </span>
        </header>

        {/* HERO */}
        <section style={{ marginBottom: "35px" }}>
          <p style={{
            color: "#a78bfa",
            fontSize: "11px",
            fontWeight: 800,
            letterSpacing: "3px",
          }}>
            YOUR FUTURE STARTS HERE
          </p>

          <h1 style={{
            fontSize: "clamp(34px, 6vw, 55px)",
            lineHeight: 1.15,
            fontWeight: 800,
            margin: "12px 0",
          }}>
            Learn Beyond
            <br />
            <span style={{
              background: "linear-gradient(90deg,#a78bfa,#22d3ee)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}>
              Boundaries.
            </span>
          </h1>

          <p style={{
            color: "#94a3b8",
            fontSize: "14px",
            lineHeight: 1.8,
            maxWidth: "520px",
          }}>
            Explore the technologies shaping tomorrow. Discover your next
            skill and turn your curiosity into innovation.
          </p>
        </section>

        {/* DEVICE SELECTOR */}
        <section style={styles.panel}>
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "10px",
            marginBottom: "18px",
          }}>
            <div>
              <h2 style={{ fontSize: "16px", margin: 0 }}>Display Configuration</h2>
              <p style={{ color: "#8490a9", fontSize: "12px", margin: "6px 0 0" }}>
                Choose a device to preview the responsive gallery
              </p>
            </div>

            <span style={{
              color: "#4ade80",
              background: "#123126",
              borderRadius: "20px",
              padding: "7px 12px",
              fontSize: "10px",
            }}>
              ● SYSTEM ACTIVE
            </span>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: "10px",
          }}>
            {deviceOptions.map((item) => (
              <button
                key={item.id}
                onClick={() => setDevice(item.id)}
                style={{
                  background: device === item.id
                    ? "linear-gradient(135deg,#6d42ce,#4932a0)"
                    : "#0b1020",
                  color: "#ffffff",
                  border: device === item.id
                    ? "1px solid #a78bfa"
                    : "1px solid #303951",
                  borderRadius: "13px",
                  padding: "15px 5px",
                  cursor: "pointer",
                  boxShadow: device === item.id
                    ? "0 5px 20px #7c3aed33"
                    : "none",
                  transition: "all 0.2s ease",
                }}
              >
                <div style={{ fontSize: "23px" }}>{item.icon}</div>
                <div style={{ fontWeight: 700, fontSize: "13px", marginTop: "7px" }}>
                  {item.label}
                </div>
                <div style={{ fontSize: "10px", color: "#c4b5fd", marginTop: "5px" }}>
                  {item.width}
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* GALLERY HEADER */}
        <section style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "end",
          flexWrap: "wrap",
          gap: "12px",
          marginBottom: "20px",
        }}>
          <div>
            <p style={{
              color: "#a78bfa",
              fontSize: "10px",
              letterSpacing: "2px",
              fontWeight: 800,
            }}>
              KNOWLEDGE HUB / 2026
            </p>
            <h2 style={{ fontSize: "25px", margin: "7px 0 0", fontWeight: 800 }}>
              Explore Courses
            </h2>
          </div>

          <div style={{
            background: "#171d32",
            border: "1px solid #343c58",
            borderRadius: "10px",
            padding: "10px 14px",
            fontSize: "12px",
            color: "#c4b5fd",
          }}>
            {activeDevice.count} COLUMN{activeDevice.count > 1 ? "S" : ""} ACTIVE
          </div>
        </section>

        {/* RESPONSIVE GRID */}
        <main style={{
          display: "grid",
          gridTemplateColumns: `repeat(${activeDevice.count}, minmax(0, 1fr))`,
          gap: "17px",
          transition: "all 0.3s ease",
        }}>
          {courses.map((course) => (
            <article
              key={course.number}
              style={{
                background: "linear-gradient(145deg,#171e34,#101526)",
                border: "1px solid #303951",
                borderRadius: "17px",
                padding: "21px",
                minWidth: 0,
                boxShadow: "0 12px 30px #00000025",
              }}
            >
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "25px",
              }}>
                <div style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "13px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: `${course.color}18`,
                  border: `1px solid ${course.color}55`,
                  color: course.color,
                  fontSize: "25px",
                }}>
                  {course.icon}
                </div>

                <span style={{
                  color: "#64748b",
                  fontSize: "12px",
                  fontWeight: 700,
                }}>
                  #{course.number}
                </span>
              </div>

              <p style={{
                color: course.color,
                fontSize: "9px",
                fontWeight: 800,
                letterSpacing: "1.5px",
                marginBottom: "9px",
              }}>
                {course.category}
              </p>

              <h3 style={{
                fontSize: "18px",
                fontWeight: 800,
                lineHeight: 1.4,
                margin: "0 0 12px",
                overflowWrap: "anywhere",
              }}>
                {course.title}
              </h3>

              <p style={{
                color: "#9aa5bb",
                fontSize: "12px",
                lineHeight: 1.8,
                minHeight: "65px",
                margin: 0,
              }}>
                {course.description}
              </p>

              <div style={{
                borderTop: "1px solid #303951",
                margin: "20px 0 15px",
              }} />

              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "8px",
              }}>
                <span style={{ color: "#aab4c8", fontSize: "11px" }}>
                  ◷ {course.duration}
                </span>

                <span style={{
                  color: "#c4b5fd",
                  background: "#282044",
                  padding: "6px 10px",
                  borderRadius: "20px",
                  fontSize: "9px",
                }}>
                  {course.level}
                </span>
              </div>

              {/* REQUIRED DESKTOP BADGE */}
              {device !== "phone" && (
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginTop: "17px",
                  padding: "10px",
                  borderRadius: "9px",
                  background: "#123126",
                  border: "1px solid #236346",
                  color: "#6ee7b7",
                  fontSize: "10px",
                  fontWeight: 700,
                }}>
                  <span>✦ Desktop Info</span>
                  <span>✓ Available</span>
                </div>
              )}
            </article>
          ))}
        </main>

        {/* FOOTER */}
        <footer style={{
          borderTop: "1px solid #27314b",
          marginTop: "45px",
          paddingTop: "20px",
          textAlign: "center",
          color: "#64748b",
          fontSize: "10px",
          letterSpacing: "2px",
        }}>
          OBSIDIAN ACADEMY © 2026 · LEARN WITHOUT LIMITS
        </footer>

      </div>
    </div>
  );
}
