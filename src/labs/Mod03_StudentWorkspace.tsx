
import React, { useState } from "react";

type Page = "overview" | "books" | "members";

const books = [
  { id: "BK001", title: "Atomic Habits", author: "James Clear", category: "Self Growth", status: "Available", color: "#9b8cff", icon: "📘" },
  { id: "BK002", title: "The Alchemist", author: "Paulo Coelho", category: "Fiction", status: "Issued", color: "#f1a56e", icon: "📙" },
  { id: "BK003", title: "Clean Code", author: "Robert C. Martin", category: "Technology", status: "Available", color: "#64c9b1", icon: "📗" },
  { id: "BK004", title: "Deep Work", author: "Cal Newport", category: "Productivity", status: "Available", color: "#e58bb3", icon: "📕" },
  { id: "BK005", title: "The Psychology of Money", author: "Morgan Housel", category: "Finance", status: "Issued", color: "#e5c36f", icon: "📔" },
];

const members = [
  { id: "MB101", name: "Aarav Sharma", course: "Computer Science", joined: "Jan 2026", status: "Active", initials: "AS", color: "#8978ef" },
  { id: "MB102", name: "Ananya Reddy", course: "Information Science", joined: "Feb 2026", status: "Active", initials: "AR", color: "#d879a7" },
  { id: "MB103", name: "Rahul Kumar", course: "Computer Science", joined: "Mar 2026", status: "Inactive", initials: "RK", color: "#49ae9a" },
  { id: "MB104", name: "Meera Nair", course: "Electronics", joined: "Mar 2026", status: "Active", initials: "MN", color: "#d99b5c" },
];

export  function Mod03_StudentWorkspace() {
  const [page, setPage] = useState<Page>("overview");

  // This state belongs to the persistent outer layout.
  const [stickyNote, setStickyNote] = useState("");

  const [bookSearch, setBookSearch] = useState("");
  const [bookCategory, setBookCategory] = useState("All");
  const [memberSearch, setMemberSearch] = useState("");

  const routes: Record<Page, string> = {
    overview: "/admin",
    books: "/admin/books",
    members: "/admin/members",
  };

  function navigate(nextPage: Page) {
    setPage(nextPage);
  }

  return (
    <AdminLayout
      page={page}
      currentUrl={routes[page]}
      stickyNote={stickyNote}
      setStickyNote={setStickyNote}
      navigate={navigate}
    >
      {page === "overview" && <OverviewPage navigate={navigate} />}
      
      {page === "books" && (
        <BooksPage
          search={bookSearch}
          setSearch={setBookSearch}
          category={bookCategory}
          setCategory={setBookCategory}
        />
      )}

      {page === "members" && (
        <MembersPage
          search={memberSearch}
          setSearch={setMemberSearch}
        />
      )}
    </AdminLayout>
  );
}

// --------------------------------------------------
// SHARED ADMIN LAYOUT
// --------------------------------------------------

type LayoutProps = {
  children: React.ReactNode;
  page: Page;
  currentUrl: string;
  stickyNote: string;
  setStickyNote: (value: string) => void;
  navigate: (page: Page) => void;
};

function AdminLayout({
  children,
  page,
  currentUrl,
  stickyNote,
  setStickyNote,
  navigate,
}: LayoutProps) {
  const menu = [
    { id: "overview" as Page, label: "Overview", icon: "◈" },
    { id: "books" as Page, label: "Books", icon: "▤" },
    { id: "members" as Page, label: "Members", icon: "♙" },
  ];

  return (
    <div style={s.app}>
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; background: #0b0d16; }
        button, input, textarea, select { font: inherit; }
        button { cursor: pointer; }
        button:focus-visible, input:focus-visible, textarea:focus-visible, select:focus-visible {
          outline: 2px solid #9b8cff;
          outline-offset: 3px;
        }
        .nav-item { transition: .2s ease; }
        .nav-item:hover { background: #25243b !important; color: #fff !important; }
        .action-card { transition: .2s ease; }
        .action-card:hover { transform: translateY(-4px); border-color: #7568c9 !important; }
        .data-row:hover { background: #202132 !important; }
        .primary-btn:hover { filter: brightness(1.15); }
        input::placeholder, textarea::placeholder { color: #77788f; }
      `}</style>

      <div style={s.shell}>
        {/* FIXED SIDEBAR */}
        <aside style={s.sidebar}>
          <div style={s.brand}>
            <div style={s.brandIcon}>✦</div>
            <div>
              <div style={s.brandName}>LUMEN</div>
              <div style={s.brandSub}>LIBRARY SYSTEM</div>
            </div>
          </div>

          <div style={s.sideSection}>WORKSPACE</div>

          <nav style={s.navigation}>
            {menu.map((item) => (
              <button
                key={item.id}
                className="nav-item"
                onClick={() => navigate(item.id)}
                style={{
                  ...s.navItem,
                  ...(page === item.id ? s.navActive : {}),
                }}
              >
                <span style={s.navIcon}>{item.icon}</span>
                <span>{item.label}</span>
                {page === item.id && <span style={s.activeDot}>●</span>}
              </button>
            ))}
          </nav>

          <div style={s.sidebarSpacer} />

          {/* STICKY NOTE: remains mounted during page changes */}
          <div style={s.noteCard}>
            <div style={s.noteHeading}>
              <span>✎</span> SIDEBAR STICKY NOTE
            </div>
            <textarea
              value={stickyNote}
              onChange={(e) => setStickyNote(e.target.value)}
              placeholder="Write a reminder here..."
              style={s.noteInput}
              rows={5}
            />
            <div style={s.noteHint}>Your note stays when you switch tabs.</div>
          </div>

          <div style={s.profile}>
            <div style={s.profileAvatar}>LA</div>
            <div>
              <div style={s.profileName}>Library Admin</div>
              <div style={s.profileRole}>Administrator</div>
            </div>
            <span style={s.profileMore}>•••</span>
          </div>
        </aside>

        {/* RIGHT SIDE: TOP BAR + SWAPPABLE CONTENT */}
        <main style={s.main}>
          <header style={s.topbar}>
            <div>
              <div style={s.breadcrumb}>LIBRARY / ADMIN</div>
              <div style={s.topTitle}>
                {page === "overview" ? "Dashboard" : page === "books" ? "Book Collection" : "Members"}
              </div>
            </div>

            <div style={s.topRight}>
              <div style={s.routeBox}>
                <span style={{ color: "#62d6a8" }}>●</span>
                <span style={s.routeText}>{currentUrl}</span>
              </div>
              <div style={s.topAvatar}>LA</div>
            </div>
          </header>

          <div style={s.content}>
            {/* ONLY THIS CONTENT AREA CHANGES */}
            {children}
          </div>

          <footer style={s.footer}>
            LUMEN LIBRARY CONSOLE <span>•</span> Built for smarter library management
          </footer>
        </main>
      </div>
    </div>
  );
}

// --------------------------------------------------
// OVERVIEW — DEFAULT INDEX PAGE
// --------------------------------------------------

function OverviewPage({ navigate }: { navigate: (page: Page) => void }) {
  return (
    <div>
      <div style={s.welcome}>
        <div>
          <div style={s.eyebrow}>YOUR LIBRARY AT A GLANCE</div>
          <h1 style={s.heading}>Good morning, Admin <span>✦</span></h1>
          <p style={s.muted}>Here's what's happening inside your library today.</p>
        </div>
        <div style={s.dateBadge}>✧ LIBRARY OVERVIEW</div>
      </div>

      <div style={s.statsGrid}>
        <StatCard icon="▤" label="Total Books" value="1,284" change="+12 this month" color="#a18bff" />
        <StatCard icon="♙" label="Registered Members" value="486" change="+28 this month" color="#61cbb0" />
        <StatCard icon="↗" label="Books Issued" value="193" change="Currently borrowed" color="#e7ae70" />
        <StatCard icon="◷" label="Available Books" value="1,091" change="Ready to borrow" color="#e28db5" />
      </div>

      <div style={s.sectionRow}>
        <div>
          <h2 style={s.sectionTitle}>Quick Access</h2>
          <p style={s.muted}>Jump into your library workspace.</p>
        </div>
      </div>

      <div style={s.quickGrid}>
        <button className="action-card" onClick={() => navigate("books")} style={s.quickCard}>
          <div style={{ ...s.quickIcon, background: "#292444", color: "#a18bff" }}>▤</div>
          <h3 style={s.cardTitle}>Explore Books</h3>
          <p style={s.muted}>Browse the collection and check availability.</p>
          <span style={s.cardLink}>Open collection →</span>
        </button>

        <button className="action-card" onClick={() => navigate("members")} style={s.quickCard}>
          <div style={{ ...s.quickIcon, background: "#203b38", color: "#61cbb0" }}>♙</div>
          <h3 style={s.cardTitle}>Manage Members</h3>
          <p style={s.muted}>View registered members and their status.</p>
          <span style={{ ...s.cardLink, color: "#61cbb0" }}>Open members →</span>
        </button>
      </div>

      <div style={s.activityPanel}>
        <div style={s.sectionRow}>
          <div>
            <h2 style={s.sectionTitle}>Library Activity</h2>
            <p style={s.muted}>A quick snapshot of today's operations.</p>
          </div>
          <span style={s.liveBadge}>● SYSTEM ACTIVE</span>
        </div>

        {[
          ["📚", "Book collection", "Your catalogue is ready to explore.", "01"],
          ["👥", "Member directory", "Your registered members are organised.", "02"],
          ["✨", "Admin workspace", "Your dashboard is running smoothly.", "03"],
        ].map((item) => (
          <div key={item[3]} style={s.activityRow}>
            <div style={s.activityIcon}>{item[0]}</div>
            <div style={{ flex: 1 }}>
              <div style={s.activityTitle}>{item[1]}</div>
              <div style={s.muted}>{item[2]}</div>
            </div>
            <span style={s.activityNumber}>{item[3]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// --------------------------------------------------
// REUSABLE STAT CARD
// --------------------------------------------------

function StatCard({
  icon, label, value, change, color,
}: {
  icon: string;
  label: string;
  value: string;
  change: string;
  color: string;
}) {
  return (
    <div style={s.statCard}>
      <div style={{ ...s.statIcon, color, background: `${color}18` }}>{icon}</div>
      <div style={s.statLabel}>{label}</div>
      <div style={s.statValue}>{value}</div>
      <div style={s.statChange}>{change}</div>
    </div>
  );
}

// --------------------------------------------------
// BOOKS PAGE
// --------------------------------------------------

function BooksPage({
  search, setSearch, category, setCategory,
}: {
  search: string;
  setSearch: (value: string) => void;
  category: string;
  setCategory: (value: string) => void;
}) {
  const categories = ["All", "Fiction", "Technology", "Self Growth", "Productivity", "Finance"];

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase()) ||
      book.id.toLowerCase().includes(search.toLowerCase());

    const matchesCategory = category === "All" || book.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <div style={s.pageIntro}>
        <div style={s.eyebrow}>YOUR DIGITAL CATALOGUE</div>
        <h1 style={s.heading}>Book Collection <span>📚</span></h1>
        <p style={s.muted}>Discover and manage the books in your library.</p>
      </div>

      <div style={s.toolbar}>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by title, author or book ID..."
          style={s.searchInput}
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={s.select}
        >
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div style={s.resultText}>SHOWING {filteredBooks.length} BOOKS</div>

      <div style={s.bookGrid}>
        {filteredBooks.length > 0 ? filteredBooks.map((book) => (
          <div key={book.id} style={s.bookCard}>
            <div style={{ ...s.bookCover, background: `${book.color}20`, color: book.color }}>
              <span>{book.icon}</span>
              <small>{book.id}</small>
            </div>
            <div style={s.bookInfo}>
              <span style={s.bookCategory}>{book.category}</span>
              <h3 style={s.bookTitle}>{book.title}</h3>
              <p style={s.muted}>by {book.author}</p>
              <span style={{
                ...s.status,
                color: book.status === "Available" ? "#65d6ae" : "#e8b477",
                background: book.status === "Available" ? "#65d6ae18" : "#e8b47718",
              }}>
                ● {book.status}
              </span>
            </div>
          </div>
        )) : (
          <div style={s.empty}>No books match your search. Try another title or category.</div>
        )}
      </div>
    </div>
  );
}

// --------------------------------------------------
// MEMBERS PAGE
// --------------------------------------------------

function MembersPage({
  search, setSearch,
}: {
  search: string;
  setSearch: (value: string) => void;
}) {
  const filteredMembers = members.filter((member) =>
    member.name.toLowerCase().includes(search.toLowerCase()) ||
    member.id.toLowerCase().includes(search.toLowerCase()) ||
    member.course.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div style={s.pageIntro}>
        <div style={s.eyebrow}>PEOPLE OF THE LIBRARY</div>
        <h1 style={s.heading}>Member Directory <span>♙</span></h1>
        <p style={s.muted}>Manage and explore your registered library members.</p>
      </div>

      <div style={s.memberSummary}>
        <div>
          <div style={s.summaryLabel}>TOTAL MEMBERS</div>
          <div style={s.summaryValue}>{members.length}</div>
        </div>
        <div>
          <div style={s.summaryLabel}>ACTIVE MEMBERS</div>
          <div style={{ ...s.summaryValue, color: "#65d6ae" }}>
            {members.filter((m) => m.status === "Active").length}
          </div>
        </div>
        <div>
          <div style={s.summaryLabel}>INACTIVE MEMBERS</div>
          <div style={{ ...s.summaryValue, color: "#e8b477" }}>
            {members.filter((m) => m.status === "Inactive").length}
          </div>
        </div>
      </div>

      <div style={s.toolbar}>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by member name, ID or course..."
          style={s.searchInput}
        />
      </div>

      <div style={s.memberPanel}>
        <div style={s.tableHeader}>
          <span>MEMBER</span>
          <span>MEMBER ID</span>
          <span>JOINED</span>
          <span>STATUS</span>
        </div>

        {filteredMembers.length > 0 ? filteredMembers.map((member) => (
          <div className="data-row" key={member.id} style={s.memberRow}>
            <div style={s.memberIdentity}>
              <div style={{ ...s.memberAvatar, background: member.color }}>
                {member.initials}
              </div>
              <div>
                <div style={s.activityTitle}>{member.name}</div>
                <div style={s.muted}>{member.course}</div>
              </div>
            </div>
            <span style={s.memberId}>{member.id}</span>
            <span style={s.muted}>{member.joined}</span>
            <span style={{
              ...s.status,
              color: member.status === "Active" ? "#65d6ae" : "#e8b477",
              background: member.status === "Active" ? "#65d6ae18" : "#e8b47718",
            }}>
              ● {member.status}
            </span>
          </div>
        )) : (
          <div style={s.empty}>No members found. Try a different search.</div>
        )}
      </div>
    </div>
  );
}

// --------------------------------------------------
// DARK THEME DESIGN SYSTEM
// --------------------------------------------------

const s: { [key: string]: React.CSSProperties } = {
  app: {
    minHeight: "100vh",
    background: "#0b0d16",
    color: "#eeeefa",
    fontFamily: "Inter, Arial, sans-serif",
    padding: 16,
  },
  shell: {
    maxWidth: 1450,
    minHeight: "calc(100vh - 32px)",
    margin: "0 auto",
    display: "flex",
    background: "#111321",
    border: "1px solid #25263a",
    borderRadius: 20,
    overflow: "hidden",
    boxShadow: "0 25px 80px #00000040",
  },
  sidebar: {
    width: 245,
    flexShrink: 0,
    background: "#151625",
    borderRight: "1px solid #292a3d",
    padding: "27px 17px 18px",
    display: "flex",
    flexDirection: "column",
    minHeight: 850,
  },
  brand: { display: "flex", alignItems: "center", gap: 12, padding: "0 8px 35px" },
  brandIcon: {
    width: 42, height: 42, borderRadius: 13,
    background: "linear-gradient(135deg,#a28bff,#6351ca)",
    display: "grid", placeItems: "center", color: "#fff", fontSize: 25,
  },
  brandName: { fontWeight: 900, letterSpacing: 3, fontSize: 17 },
  brandSub: { fontSize: 8, color: "#8889a5", letterSpacing: 2, marginTop: 4 },
  sideSection: { fontSize: 9, letterSpacing: 2, color: "#777991", fontWeight: 800, padding: "0 12px 13px" },
  navigation: { display: "flex", flexDirection: "column", gap: 7 },
  navItem: {
    border: "none", background: "transparent", color: "#999ab3",
    padding: "13px 13px", borderRadius: 10, display: "flex",
    alignItems: "center", gap: 13, textAlign: "left", fontSize: 13,
  },
  navActive: { background: "linear-gradient(100deg,#302b52,#26233f)", color: "#c5baff", boxShadow: "inset 3px 0 #a18bff" },
  navIcon: { fontSize: 19, width: 22, textAlign: "center" },
  activeDot: { marginLeft: "auto", color: "#a18bff", fontSize: 9 },
  sidebarSpacer: { flex: 1, minHeight: 35 },
  noteCard: { background: "#202033", border: "1px solid #39344f", borderRadius: 13, padding: 13, marginBottom: 19 },
  noteHeading: { fontSize: 9, letterSpacing: 1, fontWeight: 800, color: "#b9aaff", display: "flex", gap: 8, alignItems: "center" },
  noteInput: { width: "100%", marginTop: 12, resize: "vertical", minHeight: 85, background: "#171827", border: "1px solid #39374d", borderRadius: 8, padding: 10, color: "#eeeefa", fontSize: 12, lineHeight: 1.5 },
  noteHint: { fontSize: 9, color: "#85869e", marginTop: 8, lineHeight: 1.5 },
  profile: { borderTop: "1px solid #303044", paddingTop: 17, display: "flex", alignItems: "center", gap: 10 },
  profileAvatar: { width: 35, height: 35, borderRadius: 11, display: "grid", placeItems: "center", background: "#51447f", color: "#d8ceff", fontSize: 11, fontWeight: 800 },
  profileName: { fontSize: 11, fontWeight: 700 },
  profileRole: { fontSize: 10, color: "#85869e", marginTop: 4 },
  profileMore: { marginLeft: "auto", color: "#85869e" },
  main: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column", background: "#10121e" },
  topbar: { minHeight: 88, padding: "18px 28px", borderBottom: "1px solid #28293b", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 15, flexWrap: "wrap" },
  breadcrumb: { fontSize: 9, letterSpacing: 2, color: "#81829d", fontWeight: 800 },
  topTitle: { fontSize: 19, fontWeight: 750, marginTop: 7 },
  topRight: { display: "flex", alignItems: "center", gap: 14 },
  routeBox: { display: "flex", alignItems: "center", gap: 9, background: "#1c2030", border: "1px solid #34354b", borderRadius: 9, padding: "10px 13px" },
  routeText: { fontSize: 11, color: "#c3b7ff", fontFamily: "monospace" },
  topAvatar: { width: 35, height: 35, borderRadius: 11, display: "grid", placeItems: "center", background: "#51447f", color: "#ddd4ff", fontSize: 11, fontWeight: 800 },
  content: { padding: "30px 28px", flex: 1, minWidth: 0 },
  footer: { padding: "17px 28px", borderTop: "1px solid #28293b", color: "#777991", fontSize: 9, letterSpacing: 1 },
  welcome: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 15, marginBottom: 28 },
  eyebrow: { fontSize: 9, letterSpacing: 2, fontWeight: 800, color: "#a18bff" },
  heading: { fontSize: 29, lineHeight: 1.25, margin: "10px 0 7px", letterSpacing: -0.8 },
  muted: { color: "#9293aa", fontSize: 12, lineHeight: 1.7, margin: 0 },
  dateBadge: { padding: "10px 13px", background: "#23213b", border: "1px solid #454064", borderRadius: 9, color: "#c1b4ff", fontSize: 9, letterSpacing: 1, fontWeight: 800 },
  statsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))", gap: 13, marginBottom: 33 },
  statCard: { background: "#191b2b", border: "1px solid #2b2d42", borderRadius: 13, padding: 17 },
  statIcon: { width: 36, height: 36, borderRadius: 10, display: "grid", placeItems: "center", fontSize: 19, marginBottom: 14 },
  statLabel: { fontSize: 11, color: "#999ab0" },
  statValue: { fontSize: 27, fontWeight: 800, marginTop: 6 },
  statChange: { color: "#69cba9", fontSize: 10, marginTop: 7 },
  sectionRow: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 16, flexWrap: "wrap" },
  sectionTitle: { fontSize: 17, margin: "0 0 6px" },
  quickGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 14, marginBottom: 30 },
  quickCard: { background: "#191b2b", border: "1px solid #2b2d42", borderRadius: 14, padding: 19, textAlign: "left", color: "#eeeefa" },
  quickIcon: { width: 43, height: 43, borderRadius: 12, display: "grid", placeItems: "center", fontSize: 22 },
  cardTitle: { fontSize: 15, margin: "15px 0 8px" },
  cardLink: { display: "inline-block", color: "#b7a7ff", fontSize: 11, fontWeight: 800, marginTop: 15 },
  activityPanel: { background: "#191b2b", border: "1px solid #2b2d42", borderRadius: 14, padding: 20 },
  liveBadge: { fontSize: 9, color: "#69cba9", letterSpacing: 1, fontWeight: 800 },
  activityRow: { display: "flex", alignItems: "center", gap: 13, padding: "15px 0", borderTop: "1px solid #2c2d41" },
  activityIcon: { width: 37, height: 37, borderRadius: 10, background: "#25263b", display: "grid", placeItems: "center", fontSize: 17 },
  activityTitle: { fontSize: 12, fontWeight: 750, marginBottom: 4 },
  activityNumber: { color: "#777991", fontSize: 11, fontFamily: "monospace" },
  pageIntro: { marginBottom: 25 },
  toolbar: { display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 17 },
  searchInput: { flex: "1 1 230px", minWidth: 0, background: "#191b2b", color: "#eeeefa", border: "1px solid #34354b", borderRadius: 10, padding: "13px 15px", fontSize: 12 },
  select: { minWidth: 150, background: "#191b2b", color: "#eeeefa", border: "1px solid #34354b", borderRadius: 10, padding: "12px", fontSize: 12 },
  resultText: { fontSize: 9, color: "#85869e", letterSpacing: 1.5, marginBottom: 13 },
  bookGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(235px,1fr))", gap: 14 },
  bookCard: { display: "flex", gap: 14, padding: 15, background: "#191b2b", border: "1px solid #2b2d42", borderRadius: 13, minWidth: 0 },
  bookCover: { width: 73, minWidth: 73, height: 105, borderRadius: 8, display: "flex", flexDirection: "column", justifyContent: "space-between", alignItems: "center", padding: 10 },
  bookInfo: { minWidth: 0 },
  bookCategory: { fontSize: 9, color: "#aa9aff", textTransform: "uppercase", letterSpacing: 1 },
  bookTitle: { fontSize: 13, lineHeight: 1.4, margin: "8px 0 5px" },
  status: { display: "inline-block", borderRadius: 20, padding: "6px 9px", fontSize: 9, fontWeight: 800, marginTop: 10 },
  memberSummary: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 13, marginBottom: 20 },
  summaryLabel: { color: "#8889a3", fontSize: 9, letterSpacing: 1 },
  summaryValue: { fontSize: 25, fontWeight: 800, marginTop: 7 },
  memberPanel: { background: "#191b2b", border: "1px solid #2b2d42", borderRadius: 13, overflow: "hidden" },
  tableHeader: { display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 10, padding: "15px 17px", fontSize: 9, color: "#85869e", letterSpacing: 1, borderBottom: "1px solid #303146" },
  memberRow: { display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", alignItems: "center", gap: 10, padding: "15px 17px", borderBottom: "1px solid #292b3e" },
  memberIdentity: { display: "flex", alignItems: "center", gap: 10, minWidth: 0 },
  memberAvatar: { width: 34, height: 34, flexShrink: 0, borderRadius: 10, display: "grid", placeItems: "center", color: "#fff", fontSize: 10, fontWeight: 800 },
  memberId: { color: "#b6a8ff", fontSize: 10, fontFamily: "monospace" },
  empty: { padding: 35, textAlign: "center", color: "#999ab0", fontSize: 13, gridColumn: "1 / -1" },
};
