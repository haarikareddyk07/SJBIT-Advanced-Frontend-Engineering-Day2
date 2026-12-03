
import React, { useMemo, useState } from "react";

type Branch = "All" | "CSE" | "ISE";

type Student = {
  rollNo: string;
  name: string;
  branch: "CSE" | "ISE";
  cgpa: number;
  year: string;
  emoji: string;
  color: string;
};

const students: Student[] = [
  {
    rollNo: "101",
    name: "Aarav Sharma",
    branch: "CSE",
    cgpa: 9.2,
    year: "2nd Year",
    emoji: "👨‍💻",
    color: "#7357ff",
  },
  {
    rollNo: "102",
    name: "Ananya Reddy",
    branch: "ISE",
    cgpa: 9.5,
    year: "2nd Year",
    emoji: "👩‍🎓",
    color: "#ed69a6",
  },
  {
    rollNo: "103",
    name: "Rahul Kumar",
    branch: "CSE",
    cgpa: 8.8,
    year: "2nd Year",
    emoji: "🧑‍💻",
    color: "#12a99a",
  },
  {
    rollNo: "104",
    name: "Meera Nair",
    branch: "ISE",
    cgpa: 9.1,
    year: "2nd Year",
    emoji: "👩‍💻",
    color: "#f39b43",
  },
];

export function Mod02_StudentWorkspace() {
  const [branch, setBranch] = useState<Branch>("All");
  const [selectedRollNo, setSelectedRollNo] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [testRollNo, setTestRollNo] = useState("");
  const [instantSwitches, setInstantSwitches] = useState(0);

  const selectedStudent = students.find(
    (student) => student.rollNo === selectedRollNo
  );

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesBranch =
        branch === "All" || student.branch === branch;

      const searchText = search.trim().toLowerCase();

      const matchesSearch =
        student.name.toLowerCase().includes(searchText) ||
        student.rollNo.toLowerCase().includes(searchText);

      return matchesBranch && matchesSearch;
    });
  }, [branch, search]);

  const currentAddress = selectedRollNo
    ? `/students/${selectedRollNo}`
    : branch === "All"
      ? "/students"
      : `/students?branch=${branch}`;

  function navigateToList(filter: Branch) {
    setBranch(filter);
    setSelectedRollNo(null);
    setTestRollNo("");
    setInstantSwitches((count) => count + 1);
  }

  function navigateToStudent(rollNo: string) {
    setSelectedRollNo(rollNo.trim());
    setTestRollNo(rollNo.trim());
    setInstantSwitches((count) => count + 1);
  }

  function testStudentRoute() {
    const enteredRollNo = testRollNo.trim();

    if (!enteredRollNo) {
      alert("Please enter a roll number first!");
      return;
    }

    navigateToStudent(enteredRollNo);
  }

  function goBack() {
    setSelectedRollNo(null);
    setTestRollNo("");
    setInstantSwitches((count) => count + 1);
  }

  return (
    <div style={styles.page}>
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; }
        button, input { font: inherit; }
        button { cursor: pointer; }
        button:hover { filter: brightness(0.96); }
        .student-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(70, 80, 150, 0.13);
        }
        .student-card { transition: 0.2s ease; }
        input:focus {
          outline: 3px solid rgba(103, 85, 245, 0.15);
          border-color: #7664f5 !important;
        }
      `}</style>

      <div style={styles.container}>
        {/* HEADER */}
        <header style={styles.header}>
          <div>
            <div style={styles.logo}>🎓 CampusConnect</div>
            <p style={styles.subtitle}>
              Your student directory, all in one place.
            </p>
          </div>

          <div style={styles.headerTag}>STUDENT PORTAL ✨</div>
        </header>

        {/* ADDRESS BAR */}
        <div style={styles.addressBar}>
          <span style={{ color: "#18b77b" }}>●</span>
          <span style={styles.addressLabel}>Current Route</span>
          <code style={styles.address}>{currentAddress}</code>
          <span style={styles.routeStatus}>LIVE</span>
        </div>

        {/* ROUTE TESTER */}
        <section style={styles.testBox}>
          <div>
            <h3 style={styles.testTitle}>🧪 Test Dynamic Routes</h3>
            <p style={styles.testDescription}>
              Enter any roll number to check whether that student exists.
            </p>
          </div>

          <div style={styles.testControls}>
            <input
              value={testRollNo}
              onChange={(e) => setTestRollNo(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") testStudentRoute();
              }}
              placeholder="Enter any roll number (e.g. 999)"
              style={styles.testInput}
            />
            <button onClick={testStudentRoute} style={styles.testButton}>
              Test Route →
            </button>
          </div>
          <p style={styles.hint}>
            Try 101, 102, 999, 555 or any other roll number.
          </p>
        </section>

        {/* DETAIL PAGE */}
        {selectedRollNo !== null ? (
          selectedStudent ? (
            <section style={styles.detailCard}>
              <button onClick={goBack} style={styles.backButton}>
                ← Back to Students
              </button>

              <div style={styles.profile}>
                <div
                  style={{
                    ...styles.avatar,
                    background: selectedStudent.color,
                  }}
                >
                  {selectedStudent.emoji}
                </div>

                <div>
                  <div style={styles.profileTag}>STUDENT PROFILE</div>
                  <h1 style={styles.profileName}>
                    {selectedStudent.name}
                  </h1>
                  <p style={styles.profileRoll}>
                    Roll Number: {selectedStudent.rollNo}
                  </p>
                </div>
              </div>

              <div style={styles.detailGrid}>
                <div style={styles.detailItem}>
                  <span style={styles.detailLabel}>BRANCH</span>
                  <strong>{selectedStudent.branch}</strong>
                </div>
                <div style={styles.detailItem}>
                  <span style={styles.detailLabel}>CGPA</span>
                  <strong>{selectedStudent.cgpa}</strong>
                </div>
                <div style={styles.detailItem}>
                  <span style={styles.detailLabel}>YEAR</span>
                  <strong>{selectedStudent.year}</strong>
                </div>
                <div style={styles.detailItem}>
                  <span style={styles.detailLabel}>STATUS</span>
                  <strong style={{ color: "#13a77b" }}>Active</strong>
                </div>
              </div>
            </section>
          ) : (
            <section style={styles.notFound}>
              <div style={styles.notFoundIcon}>🔍</div>
              <h1 style={styles.notFoundTitle}>Student Not Found!</h1>
              <p style={styles.notFoundText}>
                No student exists with roll number{" "}
                <strong>{selectedRollNo}</strong>.
              </p>
              <p style={styles.notFoundHint}>
                Please check the roll number and try again.
              </p>
              <button onClick={goBack} style={styles.testButton}>
                ← Back to Student Directory
              </button>
            </section>
          )
        ) : (
          <>
            {/* WELCOME SECTION */}
            <section style={styles.hero}>
              <div>
                <span style={styles.heroTag}>WELCOME TO CAMPUSCONNECT</span>
                <h1 style={styles.heroTitle}>
                  Discover Your
                  <br />
                  <span style={{ color: "#7161ed" }}>Campus Community.</span>
                </h1>
                <p style={styles.heroText}>
                  Find student profiles, explore branches and discover
                  academic achievements.
                </p>
              </div>
              <div style={styles.heroEmoji}>🌈</div>
            </section>

            {/* STATS */}
            <div style={styles.stats}>
              <div style={styles.statCard}>
                <span style={styles.statIcon}>👥</span>
                <div>
                  <strong style={styles.statNumber}>{students.length}</strong>
                  <p style={styles.statLabel}>Total Students</p>
                </div>
              </div>
              <div style={styles.statCard}>
                <span style={styles.statIcon}>💻</span>
                <div>
                  <strong style={styles.statNumber}>2</strong>
                  <p style={styles.statLabel}>Branches</p>
                </div>
              </div>
              <div style={styles.statCard}>
                <span style={styles.statIcon}>⚡</span>
                <div>
                  <strong style={styles.statNumber}>{instantSwitches}</strong>
                  <p style={styles.statLabel}>Route Switches</p>
                </div>
              </div>
            </div>

            {/* SEARCH */}
            <section style={styles.directory}>
              <div style={styles.sectionHeading}>
                <div>
                  <h2 style={styles.sectionTitle}>Explore Students</h2>
                  <p style={styles.sectionSubtitle}>
                    Search by student name or roll number.
                  </p>
                </div>
                <span style={styles.countBadge}>
                  {filteredStudents.length} FOUND
                </span>
              </div>

              <div style={styles.searchBox}>
                <span style={{ fontSize: 21 }}>🔎</span>
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name or roll number..."
                  style={styles.searchInput}
                />
                {search && (
                  <button
                    onClick={() => setSearch("")}
                    style={styles.clearButton}
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* BRANCH FILTERS */}
              <div style={styles.filters}>
                {(["All", "CSE", "ISE"] as Branch[]).map((item) => (
                  <button
                    key={item}
                    onClick={() => navigateToList(item)}
                    style={{
                      ...styles.filterButton,
                      ...(branch === item ? styles.activeFilter : {}),
                    }}
                  >
                    {item === "All" ? "🌟 All Students" : `📚 ${item}`}
                  </button>
                ))}
              </div>

              {/* STUDENT CARDS */}
              <div style={styles.studentGrid}>
                {filteredStudents.length > 0 ? (
                  filteredStudents.map((student) => (
                    <button
                      key={student.rollNo}
                      className="student-card"
                      onClick={() => navigateToStudent(student.rollNo)}
                      style={styles.studentCard}
                    >
                      <div style={styles.cardTop}>
                        <div
                          style={{
                            ...styles.cardAvatar,
                            background: student.color,
                          }}
                        >
                          {student.emoji}
                        </div>
                        <span style={styles.branchBadge}>
                          {student.branch}
                        </span>
                      </div>

                      <h3 style={styles.studentName}>{student.name}</h3>
                      <p style={styles.studentRoll}>
                        Roll No: {student.rollNo}
                      </p>

                      <div style={styles.cardBottom}>
                        <span>⭐ CGPA: {student.cgpa}</span>
                        <span style={styles.viewProfile}>View Profile →</span>
                      </div>
                    </button>
                  ))
                ) : (
                  <div style={styles.emptyState}>
                    <div style={{ fontSize: 42 }}>😕</div>
                    <h3>No Students Found</h3>
                    <p>
                      Try another name or roll number, or change the branch
                      filter.
                    </p>
                    <button
                      onClick={() => {
                        setSearch("");
                        setBranch("All");
                      }}
                      style={styles.testButton}
                    >
                      Clear Search
                    </button>
                  </div>
                )}
              </div>
            </section>
          </>
        )}

        <footer style={styles.footer}>
          Made for students, powered by CampusConnect 💜
        </footer>
      </div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f4f2ff, #eef9ff, #fff4f8)",
    padding: "28px 16px",
    fontFamily: "Arial, sans-serif",
    color: "#252644",
  },
  container: { maxWidth: 1050, margin: "0 auto" },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 25,
  },
  logo: { fontSize: 25, fontWeight: 800, color: "#6554d9" },
  subtitle: { color: "#77778d", margin: "7px 0 0", fontSize: 14 },
  headerTag: {
    background: "#e9e5ff",
    color: "#6655d9",
    padding: "10px 15px",
    borderRadius: 30,
    fontSize: 11,
    fontWeight: 800,
    letterSpacing: 1,
  },
  addressBar: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    flexWrap: "wrap",
    background: "#fff",
    border: "1px solid #e9e7f5",
    padding: "14px 18px",
    borderRadius: 13,
    marginBottom: 18,
    boxShadow: "0 4px 15px #28245c0a",
  },
  addressLabel: { color: "#85849b", fontSize: 12 },
  address: {
    color: "#6253d6",
    fontWeight: 700,
    fontSize: 14,
    overflowWrap: "anywhere",
  },
  routeStatus: {
    marginLeft: "auto",
    color: "#12a77a",
    fontSize: 10,
    fontWeight: 800,
  },
  testBox: {
    background: "linear-gradient(120deg, #29264f, #5142a1)",
    padding: 23,
    borderRadius: 19,
    color: "#fff",
    marginBottom: 22,
  },
  testTitle: { margin: "0 0 6px", fontSize: 19 },
  testDescription: { color: "#d5d1f2", fontSize: 13, margin: 0 },
  testControls: {
    display: "flex",
    gap: 10,
    marginTop: 17,
    flexWrap: "wrap",
  },
  testInput: {
    flex: "1 1 220px",
    minWidth: 0,
    padding: "13px 15px",
    borderRadius: 10,
    border: "1px solid #dcd8fa",
    background: "#fff",
    color: "#29264f",
  },
  testButton: {
    padding: "13px 18px",
    border: "none",
    borderRadius: 10,
    background: "#ffcf70",
    color: "#30264f",
    fontWeight: 800,
  },
  hint: { color: "#d5d1f2", fontSize: 11, marginBottom: 0 },
  hero: {
    background: "linear-gradient(110deg, #fff, #f0edff)",
    padding: "34px 30px",
    borderRadius: 22,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 15,
    marginBottom: 20,
    border: "1px solid #e8e3ff",
  },
  heroTag: {
    color: "#8a79e7",
    fontSize: 10,
    fontWeight: 800,
    letterSpacing: 1.5,
  },
  heroTitle: {
    fontSize: 34,
    lineHeight: 1.2,
    margin: "12px 0",
    color: "#29264f",
  },
  heroText: { color: "#77778d", fontSize: 14, lineHeight: 1.6, maxWidth: 480 },
  heroEmoji: { fontSize: 75 },
  stats: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: 13,
    marginBottom: 30,
  },
  statCard: {
    display: "flex",
    alignItems: "center",
    gap: 14,
    padding: 18,
    background: "#fff",
    borderRadius: 15,
    border: "1px solid #eeedf5",
  },
  statIcon: { fontSize: 27 },
  statNumber: { fontSize: 23, color: "#6253d6" },
  statLabel: { margin: "3px 0 0", color: "#85849b", fontSize: 12 },
  directory: {
    background: "#fff",
    borderRadius: 20,
    padding: 25,
    border: "1px solid #eeedf5",
  },
  sectionHeading: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 10,
  },
  sectionTitle: { margin: 0, fontSize: 22, color: "#29264f" },
  sectionSubtitle: { color: "#85849b", fontSize: 13, margin: "7px 0 0" },
  countBadge: {
    background: "#eeeaff",
    color: "#6554d9",
    borderRadius: 20,
    padding: "8px 12px",
    fontSize: 10,
    fontWeight: 800,
  },
  searchBox: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    border: "1px solid #e7e5f1",
    borderRadius: 12,
    padding: "0 14px",
    marginTop: 22,
    height: 51,
    background: "#fcfbff",
  },
  searchInput: {
    border: "none",
    outline: "none",
    flex: 1,
    minWidth: 0,
    background: "transparent",
    color: "#29264f",
    fontSize: 14,
  },
  clearButton: {
    border: "none",
    background: "#eeeaff",
    color: "#6554d9",
    borderRadius: 50,
    width: 27,
    height: 27,
  },
  filters: { display: "flex", gap: 9, flexWrap: "wrap", margin: "18px 0" },
  filterButton: {
    border: "1px solid #e8e5f4",
    background: "#fff",
    color: "#77778d",
    borderRadius: 30,
    padding: "10px 17px",
    fontWeight: 700,
    fontSize: 12,
  },
  activeFilter: {
    background: "#6756df",
    color: "#fff",
    borderColor: "#6756df",
  },
  studentGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 15,
  },
  studentCard: {
    textAlign: "left",
    background: "#fff",
    border: "1px solid #eceaf5",
    borderRadius: 16,
    padding: 18,
    color: "#29264f",
  },
  cardTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardAvatar: {
    width: 54,
    height: 54,
    borderRadius: 16,
    display: "grid",
    placeItems: "center",
    fontSize: 28,
  },
  branchBadge: {
    background: "#f0edff",
    color: "#6756df",
    padding: "6px 10px",
    borderRadius: 20,
    fontSize: 10,
    fontWeight: 800,
  },
  studentName: { margin: "17px 0 5px", fontSize: 17 },
  studentRoll: { color: "#85849b", fontSize: 12, margin: 0 },
  cardBottom: {
    borderTop: "1px solid #f0eef6",
    marginTop: 17,
    paddingTop: 13,
    display: "flex",
    justifyContent: "space-between",
    gap: 5,
    fontSize: 11,
    fontWeight: 700,
  },
  viewProfile: { color: "#6756df" },
  detailCard: {
    background: "#fff",
    borderRadius: 22,
    padding: 30,
    border: "1px solid #eceaf5",
  },
  backButton: {
    border: "none",
    background: "#f0edff",
    color: "#6554d9",
    padding: "10px 15px",
    borderRadius: 9,
    fontWeight: 700,
    marginBottom: 25,
  },
  profile: { display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 25,
    display: "grid",
    placeItems: "center",
    fontSize: 45,
  },
  profileTag: {
    fontSize: 10,
    letterSpacing: 1.5,
    color: "#8a79e7",
    fontWeight: 800,
  },
  profileName: { margin: "7px 0", fontSize: 28 },
  profileRoll: { margin: 0, color: "#85849b" },
  detailGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
    gap: 13,
    marginTop: 30,
  },
  detailItem: {
    background: "#f7f6ff",
    borderRadius: 13,
    padding: 18,
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  detailLabel: {
    fontSize: 10,
    color: "#85849b",
    fontWeight: 800,
    letterSpacing: 1,
  },
  notFound: {
    background: "#fff",
    borderRadius: 22,
    padding: "45px 20px",
    textAlign: "center",
    border: "1px solid #eceaf5",
  },
  notFoundIcon: { fontSize: 55 },
  notFoundTitle: { color: "#e15c78", fontSize: 27 },
  notFoundText: { color: "#62627a", fontSize: 15 },
  notFoundHint: { color: "#9998aa", fontSize: 13, marginBottom: 25 },
  emptyState: {
    gridColumn: "1 / -1",
    textAlign: "center",
    padding: 30,
    color: "#77778d",
  },
  footer: {
    textAlign: "center",
    color: "#9998aa",
    fontSize: 12,
    padding: "25px 0 5px",
  },
};
