
import React, { useState } from "react";

type Page = "/" | "/movies" | "/snacks" | "*";

const movies = [
  { id: 1, name: "Space Adventure", genre: "Sci-Fi", price: 180, emoji: "🚀", color: "#6d28d9" },
  { id: 2, name: "Super Hero", genre: "Action", price: 200, emoji: "🦸", color: "#be123c" },
  { id: 3, name: "Comedy Nights", genre: "Comedy", price: 150, emoji: "😂", color: "#b45309" },
  { id: 4, name: "Mystery World", genre: "Thriller", price: 170, emoji: "🕵️", color: "#0369a1" },
];

const snacks = [
  { id: 1, name: "Cheese Popcorn", price: 150, emoji: "🍿" },
  { id: 2, name: "Cold Drink", price: 80, emoji: "🥤" },
  { id: 3, name: "Pizza", price: 200, emoji: "🍕" },
  { id: 4, name: "Chocolate", price: 100, emoji: "🍫" },
  { id: 5, name: "Burger", price: 130, emoji: "🍔" },
  { id: 6, name: "Ice Cream", price: 90, emoji: "🍦" },
];

export function Mod01_StudentWorkspace() {
  const [currentPage, setCurrentPage] = useState<Page>("/");
  const [instantSwitches, setInstantSwitches] = useState(0);
  const [selectedMovie, setSelectedMovie] = useState<number | null>(null);
  const [ticketCount, setTicketCount] = useState(1);
  const [snackCounts, setSnackCounts] = useState<{ [key: number]: number }>({});
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const navigate = (page: Page) => {
    setCurrentPage(page);
    setInstantSwitches(prev => prev + 1);
  };

  const selectedMovieData = movies.find(m => m.id === selectedMovie);

  const snackTotal = snacks.reduce(
    (total, snack) => total + snack.price * (snackCounts[snack.id] || 0),
    0
  );

  const ticketTotal = (selectedMovieData?.price || 0) * ticketCount;
  const grandTotal = ticketTotal + snackTotal;

  const changeSnack = (id: number, amount: number) => {
    setSnackCounts(prev => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + amount)
    }));
    setBookingConfirmed(false);
  };

  const buttonStyle = (page: Page) => ({
    padding: "12px 20px",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.15)",
    background: currentPage === page
      ? "linear-gradient(135deg,#9333ea,#ec4899)"
      : "rgba(255,255,255,0.07)",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold" as const,
  });

  const actionStyle = {
    padding: "13px 24px",
    borderRadius: "12px",
    border: "none",
    background: "linear-gradient(135deg,#9333ea,#ec4899)",
    color: "white",
    fontWeight: "bold" as const,
    cursor: "pointer",
    marginTop: "12px",
  };

  const cardStyle = {
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.13)",
    borderRadius: "18px",
    padding: "20px",
    flex: "1 1 190px",
    textAlign: "center" as const,
  };

  const headingStyle = {
    color: "#f0abfc",
    letterSpacing: "2px",
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg,#100b2e,#241044,#111827)",
      color: "white",
      fontFamily: "Arial, sans-serif",
      padding: "25px",
      boxSizing: "border-box",
    }}>

      {/* HEADER */}
      <header style={{
        maxWidth: "1100px",
        margin: "auto",
        display: "flex",
        justifyContent: "space-between",
        flexWrap: "wrap",
        alignItems: "center",
      }}>
        <h1 style={{ color: "#e879f9" }}>🎬 CinemaX</h1>
        <span style={{ color: "#c4b5fd" }}>YOUR MOVIE EXPERIENCE</span>
      </header>

      {/* ADDRESS BAR */}
      <div style={{
        maxWidth: "1060px",
        margin: "20px auto",
        padding: "14px 20px",
        background: "rgba(255,255,255,0.08)",
        borderRadius: "12px",
        color: "#ddd6fe",
      }}>
        🌐 cinema.app{currentPage}
        <span style={{ float: "right", color: "#4ade80" }}>● Online</span>
      </div>

      {/* COUNTER */}
      <div style={{
        maxWidth: "1060px",
        margin: "auto",
        padding: "12px",
        color: "#f0abfc",
      }}>
        ⚡ Instant Switches: {instantSwitches}
      </div>

      {/* NAVIGATION */}
      <nav style={{
        maxWidth: "1060px",
        margin: "15px auto",
        display: "flex",
        flexWrap: "wrap",
        gap: "10px",
        padding: "15px",
        background: "rgba(255,255,255,0.06)",
        borderRadius: "16px",
      }}>
        <button style={buttonStyle("/")} onClick={() => navigate("/")}>🏠 Home</button>
        <button style={buttonStyle("/movies")} onClick={() => navigate("/movies")}>🎥 Movies</button>
        <button style={buttonStyle("/snacks")} onClick={() => navigate("/snacks")}>🍿 Snacks</button>
        <button style={buttonStyle("*")} onClick={() => navigate("*")}>❌ Test 404</button>
      </nav>

      {/* MAIN CONTENT */}
      <main style={{
        maxWidth: "1060px",
        margin: "auto",
        background: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.12)",
        borderRadius: "24px",
        padding: "30px",
        minHeight: "380px",
      }}>

        {/* HOME */}
        {currentPage === "/" && (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "65px" }}>🍿</div>
            <p style={headingStyle}>WELCOME TO CINEMAX</p>
            <h1 style={{ fontSize: "clamp(30px,5vw,48px)" }}>
              Lights. Camera. <span style={{ color: "#e879f9" }}>Action!</span>
            </h1>
            <p style={{ color: "#c4b5fd", lineHeight: 1.8 }}>
              Book your favourite movie, choose your snacks
              and enjoy an unforgettable cinema experience.
            </p>

            <button style={actionStyle} onClick={() => navigate("/movies")}>
              Explore Movies →
            </button>

            <div style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "15px",
              marginTop: "35px",
            }}>
              <div style={cardStyle}>🎬<h3>Latest Movies</h3><p>Choose your movie</p></div>
              <div style={cardStyle}>🍿<h3>Delicious Snacks</h3><p>Pick your favourites</p></div>
              <div style={cardStyle}>🎟️<h3>Easy Booking</h3><p>Calculate your bill</p></div>
            </div>

            {selectedMovieData && (
              <p style={{ color: "#86efac", marginTop: "25px" }}>
                Your selected movie: {selectedMovieData.name}
              </p>
            )}
          </div>
        )}

        {/* MOVIES */}
        {currentPage === "/movies" && (
          <div>
            <p style={headingStyle}>NOW SHOWING</p>
            <h1>🎥 Choose Your Movie</h1>
            <p style={{ color: "#c4b5fd" }}>
              Select one movie to continue with your booking.
            </p>

            <div style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "18px",
              marginTop: "25px",
            }}>
              {movies.map(movie => (
                <div key={movie.id} style={{
                  ...cardStyle,
                  background: selectedMovie === movie.id
                    ? "linear-gradient(145deg,#7e22ce,#4c1d95)"
                    : `linear-gradient(145deg,${movie.color},#1e1b4b)`,
                  border: selectedMovie === movie.id
                    ? "2px solid #f0abfc"
                    : "1px solid rgba(255,255,255,0.15)",
                }}>
                  <div style={{ fontSize: "55px" }}>{movie.emoji}</div>
                  <h3>{movie.name}</h3>
                  <p style={{ color: "#ddd6fe" }}>{movie.genre}</p>
                  <h3>₹{movie.price} / ticket</h3>

                  <button
                    style={{
                      ...actionStyle,
                      background: selectedMovie === movie.id
                        ? "#16a34a"
                        : "linear-gradient(135deg,#9333ea,#ec4899)",
                    }}
                    onClick={() => {
                      setSelectedMovie(movie.id);
                      setBookingConfirmed(false);
                    }}
                  >
                    {selectedMovie === movie.id ? "✓ Selected" : "Select Movie"}
                  </button>
                </div>
              ))}
            </div>

            {selectedMovieData && (
              <div style={{
                marginTop: "30px",
                padding: "22px",
                background: "rgba(147,51,234,0.18)",
                borderRadius: "16px",
              }}>
                <h3>🎟️ Number of Tickets</h3>
                <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
                  <button style={actionStyle}
                    onClick={() => {
                      setTicketCount(Math.max(1, ticketCount - 1));
                      setBookingConfirmed(false);
                    }}>
                    −
                  </button>

                  <h2>{ticketCount}</h2>

                  <button style={actionStyle}
                    onClick={() => {
                      setTicketCount(Math.min(10, ticketCount + 1));
                      setBookingConfirmed(false);
                    }}>
                    +
                  </button>
                </div>

                <p>Ticket Total: ₹{ticketTotal}</p>

                <button style={actionStyle} onClick={() => navigate("/snacks")}>
                  Continue to Snacks →
                </button>
              </div>
            )}
          </div>
        )}

        {/* SNACKS */}
        {currentPage === "/snacks" && (
          <div>
            <p style={headingStyle}>MOVIE TIME TREATS</p>
            <h1>🍿 Choose Your Snacks</h1>
            <p style={{ color: "#c4b5fd" }}>
              Select as many snacks as you like!
            </p>

            <div style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "16px",
              marginTop: "25px",
            }}>
              {snacks.map(snack => (
                <div key={snack.id} style={cardStyle}>
                  <div style={{ fontSize: "45px" }}>{snack.emoji}</div>
                  <h3>{snack.name}</h3>
                  <h3 style={{ color: "#f0abfc" }}>₹{snack.price}</h3>

                  <div style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: "15px",
                  }}>
                    <button style={actionStyle}
                      onClick={() => changeSnack(snack.id, -1)}>
                      −
                    </button>

                    <b style={{ fontSize: "20px" }}>
                      {snackCounts[snack.id] || 0}
                    </b>

                    <button style={actionStyle}
                      onClick={() => changeSnack(snack.id, 1)}>
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div style={{
              marginTop: "30px",
              padding: "22px",
              background: "rgba(147,51,234,0.18)",
              borderRadius: "16px",
            }}>
              <h2>🧾 Your Booking Summary</h2>
              <p>Movie: {selectedMovieData?.name || "Not selected"}</p>
              <p>Tickets: {selectedMovieData ? ticketCount : 0}</p>
              <p>Ticket Amount: ₹{ticketTotal}</p>
              <p>Snacks Amount: ₹{snackTotal}</p>
              <h2 style={{ color: "#f0abfc" }}>
                Total Amount: ₹{grandTotal}
              </h2>

              <button
                style={actionStyle}
                onClick={() => {
                  if (!selectedMovieData) {
                    alert("Please select a movie first!");
                    navigate("/movies");
                    return;
                  }
                  setBookingConfirmed(true);
                }}
              >
                Confirm Booking ✓
              </button>

              {bookingConfirmed && (
                <div style={{
                  marginTop: "20px",
                  padding: "18px",
                  borderRadius: "12px",
                  background: "rgba(22,163,74,0.2)",
                  border: "1px solid #4ade80",
                }}>
                  <h2 style={{ color: "#86efac" }}>🎉 Booking Confirmed!</h2>
                  <p>Your movie booking has been confirmed successfully.</p>
                  <p>Movie: {selectedMovieData?.name}</p>
                  <p>Total Paid (Demo): ₹{grandTotal}</p>
                  <p style={{ fontSize: "12px", color: "#c4b5fd" }}>
                    Demo confirmation only. No real payment has been made.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 404 */}
        {currentPage === "*" && (
          <div style={{ textAlign: "center", padding: "35px 0" }}>
            <div style={{ fontSize: "80px" }}>🚫</div>
            <h1 style={{ fontSize: "55px", color: "#f472b6" }}>404</h1>
            <h2>Oops! Page Not Found</h2>
            <p style={{ color: "#c4b5fd" }}>
              Looks like this page is outside our cinema!
            </p>
            <button style={actionStyle} onClick={() => navigate("/")}>
              🏠 Go Back Home
            </button>
          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer style={{
        textAlign: "center",
        marginTop: "30px",
        color: "#a78bfa",
        fontSize: "13px",
      }}>
        🎬 CinemaX | Your Movie Experience Begins Here ✨
      </footer>

    </div>
  );
}
