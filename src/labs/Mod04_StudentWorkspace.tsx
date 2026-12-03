
import React, { useEffect, useState } from "react";

type Bus = {
  id: number;
  number: string;
  route: string;
  time: string;
  status: string;
};

const initialBuses: Bus[] = [
  { id: 1, number: "KA-01-101", route: "Campus - Majestic", time: "08:30 AM", status: "On Time" },
  { id: 2, number: "KA-01-205", route: "Campus - Electronic City", time: "09:00 AM", status: "Delayed" },
  { id: 3, number: "KA-01-309", route: "Campus - Yelahanka", time: "09:30 AM", status: "On Time" },
];

function mockBusAPI(shouldFail: boolean): Promise<Bus[]> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      shouldFail
        ? reject(new Error("500 - Internal Server Error"))
        : resolve(initialBuses);
    }, 1000);
  });
}

export function Mod04_StudentWorkspace() {
  const [buses, setBuses] = useState<Bus[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState("");

  async function fetchBuses(shouldFail: boolean) {
    setLoading(true);
    setError("");

    try {
      const data = await mockBusAPI(shouldFail);
      setBuses(data);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setBuses([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchBuses(false);
  }, []);

  const styles: Record<string, React.CSSProperties> = {
    page: {
      minHeight: "100vh",
      padding: "35px",
      background: "linear-gradient(135deg,#080e1c,#101c32,#111827)",
      color: "#e2e8f0",
      fontFamily: "Arial, sans-serif",
    },
    card: {
      background: "rgba(25,39,62,0.85)",
      border: "1px solid #263b5b",
      padding: "24px",
      borderRadius: "16px",
      marginTop: "22px",
      boxShadow: "0 8px 30px #00000030",
    },
    button: {
      padding: "12px 20px",
      border: "none",
      borderRadius: "9px",
      background: "#2563eb",
      color: "white",
      cursor: "pointer",
      marginRight: "10px",
      marginTop: "12px",
      fontWeight: "bold",
    },
    bus: {
      background: "#111e33",
      border: "1px solid #304766",
      padding: "18px",
      borderRadius: "12px",
      marginTop: "14px",
    },
  };

  return (
    <div style={styles.page}>
      <header style={{ marginBottom: "30px" }}>
        <p style={{ color: "#38bdf8", letterSpacing: "4px", fontSize: "12px" }}>
          SMART CAMPUS TRANSIT
        </p>
        <h1 style={{ fontSize: "36px", margin: "8px 0" }}>
          ROUTE<span style={{ color: "#38bdf8" }}>FLOW</span>
        </h1>
        <p style={{ color: "#94a3b8" }}>
          Real-time bus information and API monitoring dashboard
        </p>
      </header>

      <div style={styles.card}>
        <h2>Dashboard Overview</h2>
        <div style={{ display: "flex", gap: "35px", flexWrap: "wrap" }}>
          <div>
            <p style={{ color: "#94a3b8" }}>TOTAL BUSES</p>
            <h2 style={{ color: "#38bdf8", fontSize: "30px" }}>
              {buses.length}
            </h2>
          </div>
          <div>
            <p style={{ color: "#94a3b8" }}>API STATUS</p>
            <h3 style={{ color: error ? "#f87171" : "#4ade80" }}>
              {loading ? "Loading..." : error ? "Failed" : "Connected"}
            </h3>
          </div>
          <div>
            <p style={{ color: "#94a3b8" }}>LAST UPDATED</p>
            <h3>{lastUpdated || "Not updated"}</h3>
          </div>
        </div>

        <button
          style={styles.button}
          onClick={() => fetchBuses(false)}
          disabled={loading}
        >
          ↻ Refresh Buses
        </button>

        <button
          style={{ ...styles.button, background: "#dc2626" }}
          onClick={() => fetchBuses(true)}
          disabled={loading}
        >
          ⚠ Test Error (500)
        </button>
      </div>

      {loading && (
        <div style={styles.card}>
          <h3 style={{ color: "#38bdf8" }}>Fetching Bus Data...</h3>
          <p style={{ color: "#94a3b8" }}>Please wait while the API responds.</p>
        </div>
      )}

      {error && (
        <div style={{ ...styles.card, borderColor: "#ef4444" }}>
          <h3 style={{ color: "#f87171" }}>API Request Failed</h3>
          <p>{error}</p>
          <button style={styles.button} onClick={() => fetchBuses(false)}>
            Retry Request
          </button>
        </div>
      )}

      {!loading && !error && buses.length > 0 && (
        <div style={styles.card}>
          <h2>Available Buses</h2>
          {buses.map((bus) => (
            <div key={bus.id} style={styles.bus}>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap" }}>
                <h3 style={{ color: "#38bdf8" }}>🚌 {bus.number}</h3>
                <strong style={{
                  color: bus.status === "Delayed" ? "#fbbf24" : "#4ade80",
                }}>
                  ● {bus.status}
                </strong>
              </div>
              <p style={{ color: "#cbd5e1" }}>Route: {bus.route}</p>
              <p style={{ color: "#94a3b8" }}>Departure: {bus.time}</p>
            </div>
          ))}
        </div>
      )}

      <footer style={{ textAlign: "center", marginTop: "35px", color: "#64748b", fontSize: "12px" }}>
        ROUTEFLOW • CAMPUS TRANSIT MANAGEMENT
      </footer>
    </div>
  );
}
