
import React, { useCallback, useEffect, useState } from "react";

type Book = {
  id: number;
  name: string;
  author: string;
  category: string;
};

type Club = {
  id: number;
  name: string;
  time: string;
  members: string;
};

const books: Book[] = [
  { id: 1, name: "Clean Code", author: "Robert C. Martin", category: "Programming" },
  { id: 2, name: "The Pragmatic Programmer", author: "David Thomas", category: "Software" },
  { id: 3, name: "Introduction to Algorithms", author: "Thomas H. Cormen", category: "Computer Science" },
];

const clubs: Club[] = [
  { id: 1, name: "TechVeda", time: "10:00 AM", members: "120 Members" },
  { id: 2, name: "Innovation Club", time: "02:00 PM", members: "85 Members" },
  { id: 3, name: "Coding Society", time: "04:30 PM", members: "96 Members" },
];

// Simulated API
function mockAPI(url: string): Promise<Book[] | Club[]> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (url === "/api/books") resolve(books);
      else if (url === "/api/clubs") resolve(clubs);
      else reject(new Error("API request failed"));
    }, 1000);
  });
}

// Reusable Custom Hook
function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const result = await mockAPI(url);
      setData(result as T);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, [url]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}

// Loading component
function Skeleton() {
  return (
    <div>
      {[1, 2, 3].map((item) => (
        <div className="skeleton" key={item} />
      ))}
    </div>
  );
}

// Books Widget
function BooksWidget() {
  const { data, loading, error, refetch } = useFetch<Book[]>("/api/books");

  return (
    <Widget title="Library Collection" subtitle="Books and learning resources" icon="01">
      <button className="refresh" onClick={refetch}>↻ Refetch</button>
      {loading ? <Skeleton /> :
        error ? <ErrorMessage error={error} retry={refetch} /> :
        data?.map((book) => (
          <div className="item" key={book.id}>
            <div className="item-icon">B</div>
            <div className="item-info">
              <strong>{book.name}</strong>
              <span>{book.author}</span>
            </div>
            <small className="tag">{book.category}</small>
          </div>
        ))}
    </Widget>
  );
}

// Clubs Widget
function ClubsWidget() {
  const { data, loading, error, refetch } = useFetch<Club[]>("/api/clubs");

  return (
    <Widget title="Campus Communities" subtitle="Student clubs and activities" icon="02">
      <button className="refresh" onClick={refetch}>↻ Refetch</button>
      {loading ? <Skeleton /> :
        error ? <ErrorMessage error={error} retry={refetch} /> :
        data?.map((club) => (
          <div className="item" key={club.id}>
            <div className="item-icon">C</div>
            <div className="item-info">
              <strong>{club.name}</strong>
              <span>{club.time} · {club.members}</span>
            </div>
            <small className="tag">ACTIVE</small>
          </div>
        ))}
    </Widget>
  );
}

// Reusable widget layout
function Widget({ title, subtitle, icon, children }: {
  title: string;
  subtitle: string;
  icon: string;
  children: React.ReactNode;
}) {
  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">MODULE {icon}</span>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
        <span className="live">● LIVE</span>
      </div>
      {children}
    </section>
  );
}

// Reusable error component
function ErrorMessage({ error, retry }: { error: string; retry: () => void }) {
  return (
    <div className="error">
      <h3>Unable to load data</h3>
      <p>{error}</p>
      <button className="retry" onClick={retry}>↻ Retry</button>
    </div>
  );
}

// Main Application
export  function Mod06_StudentWorkspace() {
  return (
    <div className="app">
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; }
        .app {
          min-height: 100vh;
          background: #080e19;
          color: #e5edf7;
          font-family: Arial, sans-serif;
          padding: 30px;
        }
        .container { max-width: 1200px; margin: auto; }
        .topbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 15px;
          padding-bottom: 24px;
          border-bottom: 1px solid #1d2b40;
        }
        .logo { font-size: 27px; font-weight: 800; letter-spacing: 2px; }
        .logo span { color: #38bdf8; }
        .eyebrow { color: #38bdf8; font-size: 10px; letter-spacing: 2px; font-weight: bold; }
        .top-status {
          background: #10243a;
          color: #5eead4;
          border: 1px solid #21445c;
          padding: 10px 15px;
          border-radius: 8px;
          font-size: 12px;
        }
        .hero { margin: 35px 0 28px; }
        .hero h1 { font-size: 30px; margin: 9px 0; }
        .hero p { color: #8495ad; font-size: 14px; }
        .stats { display: flex; gap: 15px; flex-wrap: wrap; }
        .stat {
          flex: 1 1 180px;
          padding: 20px;
          background: #101c2d;
          border: 1px solid #20334b;
          border-radius: 13px;
        }
        .stat small { color: #8194ad; letter-spacing: 1px; }
        .stat h2 { color: #38bdf8; margin: 12px 0 4px; font-size: 27px; }
        .stat p { color: #8295ad; font-size: 12px; margin-bottom: 0; }
        .widgets {
          display: grid;
          grid-template-columns: repeat(auto-fit,minmax(min(100%,380px),1fr));
          gap: 20px;
          margin-top: 28px;
        }
        .panel {
          background: #101c2d;
          border: 1px solid #22364f;
          border-radius: 16px;
          padding: 23px;
          min-width: 0;
          box-shadow: 0 10px 35px #00000020;
        }
        .panel-heading {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 10px;
          border-bottom: 1px solid #24364d;
          padding-bottom: 18px;
        }
        .panel-heading h2 { margin: 9px 0 5px; font-size: 20px; }
        .panel-heading p { color: #8194ad; font-size: 12px; margin: 0; }
        .live { color: #5eead4; font-size: 10px; background: #12342f; padding: 7px 9px; border-radius: 5px; }
        .refresh, .retry {
          background: #15304b;
          color: #7dd3fc;
          border: 1px solid #285477;
          padding: 9px 13px;
          border-radius: 7px;
          cursor: pointer;
          margin: 15px 0 5px;
          font-weight: bold;
        }
        .refresh:hover, .retry:hover { background: #20466a; }
        .item {
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 15px 0;
          border-bottom: 1px solid #213149;
        }
        .item:last-child { border-bottom: none; }
        .item-icon {
          width: 39px;
          height: 39px;
          border-radius: 10px;
          background: #153653;
          color: #7dd3fc;
          display: grid;
          place-items: center;
          font-weight: bold;
        }
        .item-info { flex: 1; min-width: 0; }
        .item-info strong { display: block; font-size: 13px; }
        .item-info span { display: block; color: #8295ad; font-size: 11px; margin-top: 6px; }
        .tag {
          color: #7dd3fc;
          background: #142c43;
          padding: 6px 8px;
          border-radius: 5px;
          font-size: 9px;
        }
        .skeleton {
          height: 58px;
          border-radius: 9px;
          margin-top: 13px;
          background: linear-gradient(90deg,#17263a 25%,#293c55 50%,#17263a 75%);
          background-size: 800px 100%;
          animation: shimmer 1.4s infinite linear;
        }
        @keyframes shimmer {
          from { background-position: -400px 0; }
          to { background-position: 400px 0; }
        }
        .error {
          background: #2b1923;
          border: 1px solid #703349;
          padding: 18px;
          border-radius: 10px;
          margin-top: 15px;
        }
        .error h3 { color: #fda4af; margin: 0; }
        .error p { color: #d5a3ae; font-size: 12px; }
        .footer {
          text-align: center;
          color: #62748c;
          border-top: 1px solid #1d2b40;
          margin-top: 45px;
          padding-top: 22px;
          font-size: 11px;
          letter-spacing: 1px;
        }
        @media(max-width:600px) {
          .app { padding: 17px; }
          .hero h1 { font-size: 24px; }
          .panel { padding: 17px; }
        }
      `}</style>

      <div className="container">
        <header className="topbar">
          <div>
            <div className="eyebrow">SMART CAMPUS PLATFORM</div>
            <div className="logo">NEX<span>ORA</span></div>
          </div>
          <div className="top-status">● SYSTEM ONLINE</div>
        </header>

        <section className="hero">
          <div className="eyebrow">CAMPUS INTELLIGENCE / OVERVIEW</div>
          <h1>Welcome to NEXORA</h1>
          <p>Your unified space for campus resources, knowledge and communities.</p>
        </section>

        <div className="stats">
          <div className="stat">
            <small>LIBRARY RESOURCES</small>
            <h2>03</h2>
            <p>Books available</p>
          </div>
          <div className="stat">
            <small>STUDENT COMMUNITIES</small>
            <h2>03</h2>
            <p>Active campus clubs</p>
          </div>
          <div className="stat">
            <small>API ARCHITECTURE</small>
            <h2>01</h2>
            <p>Reusable custom hook</p>
          </div>
        </div>

        <div style={{ marginTop: "32px" }}>
          <div className="eyebrow">CONNECTED MODULES</div>
          <h2 style={{ fontSize: "21px" }}>Resource Management</h2>
          <p style={{ color: "#8295ad", fontSize: "13px" }}>
            Independent widgets powered by one reusable data-fetching hook.
          </p>
        </div>

        <div className="widgets">
          <BooksWidget />
          <ClubsWidget />
        </div>

        <footer className="footer">
          NEXORA · SMART CAMPUS INTELLIGENCE · MODULE 06
        </footer>
      </div>
    </div>
  );
}
