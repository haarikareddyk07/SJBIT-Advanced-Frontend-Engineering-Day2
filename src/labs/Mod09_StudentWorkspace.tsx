
import React, { useEffect, useState } from "react";

type BookStatus = "available" | "borrowed";

type Book = {
  id: number;
  title: string;
  author: string;
  category: string;
  description: string;
  color: string;
  cover: string;
  status: BookStatus;
};

const initialBooks: Book[] = [
  {
    id: 1,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    category: "PERSONAL FINANCE",
    description:
      "An insightful exploration of how people think about money, wealth and financial decisions.",
    color: "#7660b5",
    cover: "01",
    status: "available",
  },
  {
    id: 2,
    title: "Atomic Habits",
    author: "James Clear",
    category: "SELF DEVELOPMENT",
    description:
      "A practical guide to building good habits, breaking bad ones and making small improvements.",
    color: "#b477a5",
    cover: "02",
    status: "borrowed",
  },
  {
    id: 3,
    title: "The Alchemist",
    author: "Paulo Coelho",
    category: "FICTION",
    description:
      "A captivating story about following your dreams, discovering purpose and finding your own path.",
    color: "#a78355",
    cover: "03",
    status: "available",
  },
];

// REUSABLE BADGE COMPONENT
function Badge({ status }: { status: BookStatus }) {
  const variants = {
    available: {
      label: "Available",
      background: "#e8f7ef",
      color: "#23845b",
      dot: "#32ad76",
    },
    borrowed: {
      label: "Borrowed",
      background: "#fff0ed",
      color: "#c45b50",
      dot: "#e87970",
    },
  };

  const style = variants[status];

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "7px",
        padding: "7px 12px",
        borderRadius: "30px",
        background: style.background,
        color: style.color,
        fontSize: "11px",
        fontWeight: 700,
        whiteSpace: "nowrap",
      }}
    >
      <span
        style={{
          width: "7px",
          height: "7px",
          borderRadius: "50%",
          background: style.dot,
        }}
      />
      {style.label}
    </span>
  );
}

// REUSABLE MODAL COMPONENT
function Modal({
  isOpen,
  onClose,
  children,
}: {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        background: "rgba(35, 24, 57, 0.48)",
        backdropFilter: "blur(7px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "18px",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: "470px",
          maxHeight: "90vh",
          overflowY: "auto",
          background: "#ffffff",
          borderRadius: "23px",
          padding: "28px",
          boxShadow: "0 25px 80px rgba(35, 24, 57, 0.25)",
          animation: "libraryModalIn 0.2s ease-out",
        }}
      >
        {children}
      </div>
    </div>
  );
}

// MAIN APPLICATION
export function Mod09_StudentWorkspace() {
  const [books, setBooks] = useState<Book[]>(initialBooks);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const availableCount = books.filter(
    (book) => book.status === "available"
  ).length;

  const borrowedCount = books.length - availableCount;

  const openDetails = (book: Book) => {
    setSelectedBook(book);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleBorrow = () => {
    if (!selectedBook || selectedBook.status === "borrowed") return;

    setBooks((previousBooks) =>
      previousBooks.map((book) =>
        book.id === selectedBook.id
          ? { ...book, status: "borrowed" }
          : book
      )
    );

    setSelectedBook({
      ...selectedBook,
      status: "borrowed",
    });
  };

  return (
    <div className="lavender-library">
      <style>{`
        .lavender-library {
          min-height: 100vh;
          padding: 32px 20px;
          box-sizing: border-box;
          background: #f8f6ff;
          color: #30264a;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        .library-container {
          max-width: 1100px;
          margin: 0 auto;
        }

        .library-nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 15px;
          padding-bottom: 22px;
          border-bottom: 1px solid #e9e1f5;
        }

        .library-brand {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .library-logo {
          height: 45px;
          width: 45px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 14px;
          color: white;
          font-size: 22px;
          font-weight: 800;
          background: linear-gradient(135deg, #9275d5, #6749ad);
          box-shadow: 0 6px 17px #8465c744;
        }

        .library-hero {
          margin: 42px 0 30px;
        }

        .library-eyebrow {
          color: #8064bf;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 3px;
        }

        .library-hero h1 {
          font-size: clamp(32px, 5vw, 46px);
          line-height: 1.2;
          margin: 13px 0;
          font-weight: 800;
          color: #30264a;
        }

        .library-hero p {
          color: #827a98;
          font-size: 13px;
          line-height: 1.8;
          max-width: 520px;
        }

        .library-stats {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
          margin-bottom: 35px;
        }

        .library-stat {
          background: white;
          border: 1px solid #ebe5f5;
          border-radius: 15px;
          padding: 17px;
          box-shadow: 0 5px 20px #4b34720a;
        }

        .library-stat strong {
          display: block;
          font-size: 25px;
          color: #60469e;
          margin-bottom: 5px;
        }

        .library-stat span {
          font-size: 11px;
          color: #89819c;
        }

        .library-section-title {
          display: flex;
          justify-content: space-between;
          align-items: end;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 19px;
        }

        .library-section-title h2 {
          font-size: 21px;
          margin: 0;
          color: #30264a;
        }

        .library-section-title p {
          font-size: 11px;
          color: #8b829d;
          margin: 6px 0 0;
        }

        .library-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 19px;
        }

        .library-book {
          min-width: 0;
          overflow: hidden;
          background: white;
          border: 1px solid #ebe5f5;
          border-radius: 19px;
          box-shadow: 0 8px 25px #4b34720a;
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .library-book:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px #4b347218;
        }

        .library-cover {
          height: 155px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }

        .library-cover-number {
          font-size: 65px;
          font-weight: 800;
          color: #ffffff;
          opacity: 0.9;
          letter-spacing: -4px;
        }

        .library-book-content {
          padding: 19px;
        }

        .library-book-content h3 {
          font-size: 16px;
          line-height: 1.5;
          margin: 12px 0 5px;
          color: #30264a;
        }

        .library-author {
          font-size: 11px;
          color: #9187a3;
        }

        .library-category {
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.5px;
          color: #9277c6;
        }

        .library-description {
          color: #847b96;
          font-size: 11px;
          line-height: 1.8;
          min-height: 60px;
          margin: 15px 0;
        }

        .library-button {
          width: 100%;
          padding: 12px;
          border: none;
          border-radius: 10px;
          background: #7456b6;
          color: white;
          font-size: 11px;
          font-weight: 800;
          cursor: pointer;
          transition: background 0.2s, transform 0.2s;
        }

        .library-button:hover {
          background: #5e419f;
          transform: translateY(-1px);
        }

        .library-modal-close {
          border: none;
          background: #f1edfa;
          color: #60469e;
          border-radius: 10px;
          height: 35px;
          width: 35px;
          cursor: pointer;
          font-size: 18px;
        }

        .library-footer {
          border-top: 1px solid #e9e1f5;
          margin-top: 42px;
          padding-top: 20px;
          text-align: center;
          color: #a098ae;
          font-size: 10px;
          letter-spacing: 1px;
        }

        @keyframes libraryModalIn {
          from {
            opacity: 0;
            transform: translateY(12px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @media (max-width: 750px) {
          .library-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 480px) {
          .lavender-library {
            padding: 22px 13px;
          }

          .library-grid {
            grid-template-columns: 1fr;
          }

          .library-stats {
            gap: 8px;
          }

          .library-stat {
            padding: 12px 9px;
          }

          .library-stat strong {
            font-size: 21px;
          }
        }
      `}</style>

      <div className="library-container">

        {/* HEADER */}
        <header className="library-nav">
          <div className="library-brand">
            <div className="library-logo">L</div>
            <div>
              <div style={{
                fontSize: "18px",
                fontWeight: 800,
                letterSpacing: "2px",
              }}>
                LAVENDER
              </div>
              <div style={{
                fontSize: "9px",
                color: "#9689ad",
                letterSpacing: "2px",
              }}>
                DIGITAL LIBRARY
              </div>
            </div>
          </div>

          <span style={{
            padding: "9px 14px",
            borderRadius: "30px",
            background: "#eee8fa",
            color: "#7253aa",
            fontSize: "10px",
            fontWeight: 800,
          }}>
            ✦ STUDENT COLLECTION
          </span>
        </header>

        {/* HERO */}
        <section className="library-hero">
          <div className="library-eyebrow">
            YOUR SPACE. YOUR STORIES.
          </div>

          <h1>
            A World of Books,
            <br />
            A World of Possibilities.
          </h1>

          <p>
            Discover your next favourite read. Explore our curated
            collection and keep your learning journey moving forward.
          </p>
        </section>

        {/* STATISTICS */}
        <section className="library-stats">
          <div className="library-stat">
            <strong>{books.length.toString().padStart(2, "0")}</strong>
            <span>Total Books</span>
          </div>

          <div className="library-stat">
            <strong>{availableCount.toString().padStart(2, "0")}</strong>
            <span>Available</span>
          </div>

          <div className="library-stat">
            <strong>{borrowedCount.toString().padStart(2, "0")}</strong>
            <span>Borrowed</span>
          </div>
        </section>

        {/* BOOK COLLECTION */}
        <section>
          <div className="library-section-title">
            <div>
              <h2>Curated Collection</h2>
              <p>Handpicked reads for curious minds</p>
            </div>

            <span style={{
              color: "#8064bf",
              fontSize: "11px",
              fontWeight: 700,
            }}>
              {books.length} BOOKS
            </span>
          </div>

          <div className="library-grid">
            {books.map((book) => (
              <article className="library-book" key={book.id}>

                {/* BOOK COVER */}
                <div
                  className="library-cover"
                  style={{
                    background: `linear-gradient(140deg, ${book.color}, #30264a)`,
                  }}
                >
                  <div style={{
                    position: "absolute",
                    inset: "12px",
                    border: "1px solid #ffffff55",
                    borderRadius: "10px",
                  }} />

                  <span className="library-cover-number">
                    {book.cover}
                  </span>

                  <span style={{
                    position: "absolute",
                    bottom: "12px",
                    color: "#ffffffbb",
                    fontSize: "9px",
                    letterSpacing: "3px",
                  }}>
                    LAVENDER EDITION
                  </span>
                </div>

                <div className="library-book-content">
                  <div className="library-category">
                    {book.category}
                  </div>

                  <h3>{book.title}</h3>

                  <div className="library-author">
                    by {book.author}
                  </div>

                  <p className="library-description">
                    {book.description}
                  </p>

                  <div style={{ marginBottom: "17px" }}>
                    <Badge status={book.status} />
                  </div>

                  <button
                    className="library-button"
                    onClick={() => openDetails(book)}
                  >
                    Borrow Details →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="library-footer">
          LAVENDER DIGITAL LIBRARY © 2026 · READ. DISCOVER. GROW.
        </footer>
      </div>

      {/* BOOK DETAILS MODAL */}
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
      >
        {selectedBook && (
          <div>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "22px",
            }}>
              <span style={{
                color: "#8064bf",
                fontSize: "10px",
                fontWeight: 800,
                letterSpacing: "2px",
              }}>
                BOOK INFORMATION
              </span>

              <button
                className="library-modal-close"
                onClick={closeModal}
                aria-label="Close modal"
              >
                ×
              </button>
            </div>

            <div style={{
              height: "125px",
              borderRadius: "14px",
              background: `linear-gradient(135deg, ${selectedBook.color}, #30264a)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontSize: "48px",
              fontWeight: 800,
              marginBottom: "22px",
            }}>
              {selectedBook.cover}
            </div>

            <div style={{
              color: "#9275c6",
              fontSize: "10px",
              fontWeight: 800,
              letterSpacing: "2px",
            }}>
              {selectedBook.category}
            </div>

            <h2 style={{
              color: "#30264a",
              fontSize: "24px",
              lineHeight: 1.35,
              margin: "9px 0",
            }}>
              {selectedBook.title}
            </h2>

            <p style={{
              color: "#8b829d",
              fontSize: "12px",
              marginBottom: "18px",
            }}>
              Written by {selectedBook.author}
            </p>

            <p style={{
              color: "#756d86",
              fontSize: "13px",
              lineHeight: 1.9,
              marginBottom: "20px",
            }}>
              {selectedBook.description}
            </p>

            <div style={{ marginBottom: "22px" }}>
              <Badge status={selectedBook.status} />
            </div>

            {selectedBook.status === "available" ? (
              <button
                className="library-button"
                onClick={handleBorrow}
                style={{ padding: "14px", fontSize: "12px" }}
              >
                Confirm Borrow →
              </button>
            ) : (
              <div style={{
                padding: "13px",
                borderRadius: "10px",
                background: "#fff0ed",
                color: "#bd6258",
                textAlign: "center",
                fontSize: "12px",
                fontWeight: 700,
              }}>
                This book has already been borrowed.
              </div>
            )}

            <button
              onClick={closeModal}
              style={{
                width: "100%",
                marginTop: "11px",
                padding: "12px",
                border: "1px solid #e9e1f5",
                borderRadius: "10px",
                background: "white",
                color: "#76688d",
                fontWeight: 700,
                fontSize: "11px",
                cursor: "pointer",
              }}
            >
              Close
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
}
