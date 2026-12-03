
import React, { useCallback, useEffect, useState } from "react";

type Food = {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  rating: string;
  time: string;
  emoji: string;
  color: string;
  tag: string;
};

const foodItems: Food[] = [
  {
    id: 1,
    name: "Strawberry Pancakes",
    category: "Breakfast",
    description: "Fluffy golden pancakes topped with fresh strawberries, cream and maple syrup.",
    price: 189,
    rating: "4.9",
    time: "15 min",
    emoji: "🥞",
    color: "#e9a0b2",
    tag: "Bestseller",
  },
  {
    id: 2,
    name: "Garden Fresh Salad",
    category: "Healthy",
    description: "A refreshing mix of greens, avocado, cherry tomatoes and house dressing.",
    price: 159,
    rating: "4.8",
    time: "10 min",
    emoji: "🥗",
    color: "#85ad91",
    tag: "Healthy Choice",
  },
  {
    id: 3,
    name: "Creamy Pink Pasta",
    category: "Lunch",
    description: "Delicious creamy tomato pasta with herbs, parmesan and a hint of garlic.",
    price: 249,
    rating: "4.9",
    time: "20 min",
    emoji: "🍝",
    color: "#dc91a6",
    tag: "Popular",
  },
  {
    id: 4,
    name: "Avocado Toast",
    category: "Breakfast",
    description: "Toasted sourdough with creamy avocado, herbs and crunchy seeds.",
    price: 179,
    rating: "4.7",
    time: "12 min",
    emoji: "🥑",
    color: "#9bbd91",
    tag: "Fresh Pick",
  },
  {
    id: 5,
    name: "Berry Smoothie",
    category: "Drinks",
    description: "A naturally sweet blend of strawberries, blueberries and chilled yogurt.",
    price: 129,
    rating: "4.8",
    time: "5 min",
    emoji: "🥤",
    color: "#d99ab7",
    tag: "Refreshing",
  },
  {
    id: 6,
    name: "Chocolate Dessert",
    category: "Desserts",
    description: "A rich chocolate treat finished with cream and a touch of cocoa.",
    price: 149,
    rating: "4.9",
    time: "10 min",
    emoji: "🍰",
    color: "#b68b78",
    tag: "Sweet Treat",
  },
];

const categories = [
  "All",
  "Breakfast",
  "Lunch",
  "Healthy",
  "Drinks",
  "Desserts",
];

// ASYNC DATA LOADER
async function fetchFoods(shouldFail: boolean): Promise<Food[]> {
  await new Promise((resolve) => setTimeout(resolve, 650));

  if (shouldFail) {
    throw new Error("Unable to load the menu. Please try again.");
  }

  return foodItems;
}

// REUSABLE FETCH HOOK
function useFetch<T>(loader: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  const refetch = useCallback(() => {
    setAttempt((previous) => previous + 1);
  }, []);

  useEffect(() => {
    let active = true;

    async function loadData() {
      setLoading(true);
      setError(null);

      try {
        const result = await loader();

        if (active) {
          setData(result);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Something went wrong."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadData();

    return () => {
      active = false;
    };
  }, [loader, attempt]);

  return { data, loading, error, refetch };
}

// REUSABLE BADGE
function Badge({ label, color = "#d96d91" }: {
  label: string;
  color?: string;
}) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        background: `${color}18`,
        color,
        padding: "7px 11px",
        borderRadius: "30px",
        fontSize: "10px",
        fontWeight: 800,
        whiteSpace: "nowrap",
      }}
    >
      ✦ {label}
    </span>
  );
}

// MAIN APPLICATION
export function Mod10_StudentWorkspace() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [shouldFail, setShouldFail] = useState(false);
  const [route, setRoute] = useState(window.location.pathname);

  const loader = useCallback(
    () => fetchFoods(shouldFail),
    [shouldFail]
  );

  const { data, loading, error, refetch } = useFetch<Food[]>(loader);

  // READ SEARCH AND CATEGORY FROM URL
  useEffect(() => {
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      setSearch(params.get("search") || "");
      setCategory(params.get("category") || "All");
      setRoute(window.location.pathname);
    };

    syncFromUrl();
    window.addEventListener("popstate", syncFromUrl);

    return () => window.removeEventListener("popstate", syncFromUrl);
  }, []);

  // UPDATE URL WITHOUT RELOADING THE PAGE
  const updateFilters = (nextSearch: string, nextCategory: string) => {
    const params = new URLSearchParams();

    if (nextSearch.trim()) {
      params.set("search", nextSearch.trim());
    }

    if (nextCategory !== "All") {
      params.set("category", nextCategory);
    }

    const query = params.toString();
    const newUrl = window.location.pathname + (query ? `?${query}` : "");

    window.history.replaceState({}, "", newUrl);
  };

  const changeSearch = (value: string) => {
    setSearch(value);
    updateFilters(value, category);
  };

  const changeCategory = (value: string) => {
    setCategory(value);
    updateFilters(search, value);
  };

  // SIMPLE CLIENT-SIDE ROUTING
  const navigate = (path: string) => {
    window.history.pushState({}, "", path);
    setRoute(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const selectedId = route.match(/^\/items\/(\d+)\/?$/)?.[1];

  const selectedFood = selectedId
    ? data?.find((food) => food.id === Number(selectedId))
    : undefined;

  const filteredFoods = (data || []).filter((food) => {
    const matchesSearch = food.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || food.category === category;

    return matchesSearch && matchesCategory;
  });

  const isDetailPage = Boolean(selectedId);

  return (
    <div className="pinkberry-app">
      <style>{`
        .pinkberry-app {
          min-height: 100vh;
          background: #fff8fa;
          color: #493543;
          padding: 28px 20px;
          box-sizing: border-box;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        .pb-container {
          max-width: 1120px;
          margin: 0 auto;
        }

        .pb-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 14px;
          padding-bottom: 20px;
          border-bottom: 1px solid #f2e2e8;
        }

        .pb-brand {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .pb-logo {
          width: 45px;
          height: 45px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 22px;
          font-weight: 800;
          background: linear-gradient(135deg,#ed91ad,#ce648e);
          box-shadow: 0 6px 18px #dc8da944;
        }

        .pb-hero {
          position: relative;
          overflow: hidden;
          margin: 30px 0;
          padding: 36px;
          border-radius: 23px;
          background: linear-gradient(120deg,#f9dce5,#f9edf0 55%,#e9f3e9);
        }

        .pb-hero h1 {
          max-width: 550px;
          font-size: clamp(30px,5vw,45px);
          line-height: 1.18;
          color: #57394a;
          margin: 12px 0;
          font-weight: 800;
        }

        .pb-hero p {
          max-width: 480px;
          color: #8d6c7c;
          font-size: 13px;
          line-height: 1.8;
        }

        .pb-hero-art {
          position: absolute;
          right: 45px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 105px;
          opacity: .9;
        }

        .pb-search {
          width: 100%;
          box-sizing: border-box;
          padding: 15px 17px;
          border: 1px solid #efdae3;
          border-radius: 13px;
          background: white;
          outline: none;
          color: #493543;
          font-size: 13px;
          font-family: inherit;
          transition: border .2s, box-shadow .2s;
        }

        .pb-search:focus {
          border-color: #dc8da9;
          box-shadow: 0 0 0 3px #f7e2e9;
        }

        .pb-categories {
          display: flex;
          gap: 9px;
          flex-wrap: wrap;
          margin: 18px 0 25px;
        }

        .pb-category {
          padding: 10px 16px;
          border-radius: 30px;
          border: 1px solid #eedfe5;
          background: white;
          color: #8a7480;
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
          transition: all .2s;
        }

        .pb-category.active {
          background: #d9799c;
          border-color: #d9799c;
          color: white;
          box-shadow: 0 5px 15px #d9799c33;
        }

        .pb-grid {
          display: grid;
          grid-template-columns: repeat(3,minmax(0,1fr));
          gap: 19px;
        }

        .pb-card {
          overflow: hidden;
          border: 1px solid #f0e4e8;
          border-radius: 19px;
          background: white;
          box-shadow: 0 7px 25px #6842550b;
          transition: transform .2s, box-shadow .2s;
        }

        .pb-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 30px #68425517;
        }

        .pb-food-art {
          height: 160px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 78px;
          position: relative;
        }

        .pb-card-content {
          padding: 18px;
        }

        .pb-card-content h3 {
          font-size: 16px;
          margin: 12px 0 7px;
          color: #533c4b;
        }

        .pb-card-content p {
          font-size: 11px;
          line-height: 1.8;
          color: #94818b;
          min-height: 58px;
        }

        .pb-detail-button {
          width: 100%;
          margin-top: 13px;
          border: none;
          padding: 12px;
          border-radius: 10px;
          background: #d9799c;
          color: white;
          font-size: 11px;
          font-weight: 800;
          cursor: pointer;
          transition: background .2s;
        }

        .pb-detail-button:hover {
          background: #c45f84;
        }

        .pb-back {
          border: 1px solid #ead9e1;
          background: white;
          color: #b35d80;
          border-radius: 10px;
          padding: 11px 16px;
          font-size: 12px;
          font-weight: 800;
          cursor: pointer;
          margin-bottom: 22px;
        }

        .pb-detail-panel {
          background: white;
          border: 1px solid #f0e2e8;
          border-radius: 22px;
          padding: 28px;
          box-shadow: 0 12px 35px #6842550d;
        }

        .pb-detail-art {
          min-height: 240px;
          border-radius: 17px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 115px;
          margin-bottom: 25px;
        }

        .pb-state {
          background: white;
          border: 1px solid #f0e2e8;
          border-radius: 18px;
          padding: 35px 20px;
          text-align: center;
        }

        .pb-state button {
          border: none;
          border-radius: 10px;
          padding: 12px 20px;
          background: #d9799c;
          color: white;
          font-weight: 700;
          cursor: pointer;
        }

        .pb-footer {
          text-align: center;
          border-top: 1px solid #f0e2e8;
          padding-top: 20px;
          margin-top: 42px;
          color: #ad98a3;
          font-size: 10px;
          letter-spacing: 1px;
        }

        @media(max-width:800px) {
          .pb-grid {
            grid-template-columns: repeat(2,minmax(0,1fr));
          }

          .pb-hero-art {
            right: 20px;
            font-size: 75px;
            opacity: .45;
          }
        }

        @media(max-width:520px) {
          .pinkberry-app {
            padding: 20px 13px;
          }

          .pb-grid {
            grid-template-columns: 1fr;
          }

          .pb-hero {
            padding: 25px 20px;
          }

          .pb-hero-art {
            display: none;
          }

          .pb-detail-panel {
            padding: 17px;
          }

          .pb-detail-art {
            min-height: 180px;
            font-size: 85px;
          }
        }
      `}</style>

      <div className="pb-container">

        {/* NAVIGATION */}
        <header className="pb-nav">
          <div className="pb-brand">
            <div className="pb-logo">P</div>
            <div>
              <div style={{
                fontSize: "19px",
                fontWeight: 800,
                letterSpacing: "2px",
              }}>
                PINKBERRY
              </div>
              <div style={{
                fontSize: "9px",
                letterSpacing: "2px",
                color: "#aa8d9b",
              }}>
                FOOD DISCOVERY STUDIO
              </div>
            </div>
          </div>

          <Badge label="FRESH & DELICIOUS" color="#579477" />
        </header>

        {/* HERO */}
        {!isDetailPage && (
          <section className="pb-hero">
            <div style={{
              color: "#b86c8b",
              fontSize: "10px",
              letterSpacing: "3px",
              fontWeight: 800,
            }}>
              A LITTLE TASTE OF HAPPINESS
            </div>

            <h1>
              Discover food.
              <br />
              Find your favourite.
            </h1>

            <p>
              From wholesome bites to sweet little treats, discover
              something delicious for every moment.
            </p>

            <div className="pb-hero-art">🍓</div>
          </section>
        )}

        {/* DETAIL VIEW */}
        {isDetailPage ? (
          <section style={{ marginTop: "30px" }}>
            <button
              className="pb-back"
              onClick={() => navigate("/")}
            >
              ← Back to Explore
            </button>

            {loading ? (
              <div className="pb-state">Loading food details...</div>
            ) : error ? (
              <div className="pb-state">
                <h3>Unable to load details</h3>
                <p>{error}</p>
                <button onClick={refetch}>Try Again</button>
              </div>
            ) : selectedFood ? (
              <div className="pb-detail-panel">
                <div
                  className="pb-detail-art"
                  style={{
                    background: `linear-gradient(135deg,${selectedFood.color}35,#eaf3e9)`,
                  }}
                >
                  {selectedFood.emoji}
                </div>

                <Badge label={selectedFood.tag} />

                <p style={{
                  color: "#b87894",
                  fontSize: "10px",
                  fontWeight: 800,
                  letterSpacing: "2px",
                  marginTop: "20px",
                }}>
                  {selectedFood.category.toUpperCase()}
                </p>

                <h1 style={{
                  fontSize: "clamp(25px,5vw,36px)",
                  color: "#57394a",
                  margin: "10px 0",
                }}>
                  {selectedFood.name}
                </h1>

                <p style={{
                  color: "#907d87",
                  fontSize: "13px",
                  lineHeight: 1.9,
                  maxWidth: "650px",
                }}>
                  {selectedFood.description}
                </p>

                <div style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "12px",
                  marginTop: "25px",
                }}>
                  <div style={{
                    background: "#fff0f4",
                    padding: "14px 19px",
                    borderRadius: "12px",
                    color: "#b65f82",
                    fontWeight: 800,
                  }}>
                    ₹{selectedFood.price}
                  </div>

                  <div style={{
                    background: "#eff7ef",
                    padding: "14px 19px",
                    borderRadius: "12px",
                    color: "#56866b",
                    fontWeight: 700,
                  }}>
                    ★ {selectedFood.rating} Rating
                  </div>

                  <div style={{
                    background: "#f5effb",
                    padding: "14px 19px",
                    borderRadius: "12px",
                    color: "#8b6ab0",
                    fontWeight: 700,
                  }}>
                    ◷ {selectedFood.time}
                  </div>
                </div>
              </div>
            ) : (
              <div className="pb-state">
                <div style={{ fontSize: "40px" }}>🍽️</div>
                <h3>Food item not found</h3>
                <p>This item may not exist in our collection.</p>
                <button onClick={() => navigate("/")}>
                  Back to Home
                </button>
              </div>
            )}
          </section>
        ) : (
          <>
            {/* SEARCH */}
            <section style={{ marginTop: "28px" }}>
              <div style={{
                fontSize: "17px",
                fontWeight: 800,
                marginBottom: "12px",
                color: "#57394a",
              }}>
                What are you craving today?
              </div>

              <input
                className="pb-search"
                type="text"
                placeholder="⌕  Search your favourite food..."
                value={search}
                onChange={(e) => changeSearch(e.target.value)}
              />
            </section>

            {/* CATEGORY FILTERS */}
            <section className="pb-categories">
              {categories.map((item) => (
                <button
                  key={item}
                  className={`pb-category ${category === item ? "active" : ""}`}
                  onClick={() => changeCategory(item)}
                >
                  {item}
                </button>
              ))}
            </section>

            {/* MENU HEADING */}
            <section style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "10px",
              marginBottom: "18px",
            }}>
              <div>
                <h2 style={{
                  margin: 0,
                  fontSize: "22px",
                  color: "#57394a",
                }}>
                  Explore Our Menu
                </h2>
                <p style={{
                  margin: "6px 0 0",
                  color: "#a18c97",
                  fontSize: "11px",
                }}>
                  Discover something wonderful
                </p>
              </div>

              <Badge label={`${filteredFoods.length} ITEMS`} color="#579477" />
            </section>

            {/* LOADING STATE */}
            {loading && (
              <div className="pb-state">
                <div style={{ fontSize: "35px" }}>🍓</div>
                <h3>Preparing something delicious...</h3>
                <p style={{ color: "#9b8792", fontSize: "12px" }}>
                  Loading your food collection
                </p>
              </div>
            )}

            {/* ERROR STATE */}
            {!loading && error && (
              <div className="pb-state">
                <div style={{ fontSize: "35px" }}>🌷</div>
                <h3>Oops! Something went wrong.</h3>
                <p style={{ color: "#9b8792", fontSize: "12px" }}>
                  {error}
                </p>
                <button onClick={refetch}>Retry Loading</button>
              </div>
            )}

            {/* SUCCESS STATE */}
            {!loading && !error && (
              <>
                {filteredFoods.length > 0 ? (
                  <main className="pb-grid">
                    {filteredFoods.map((food) => (
                      <article className="pb-card" key={food.id}>
                        <div
                          className="pb-food-art"
                          style={{
                            background: `linear-gradient(135deg,${food.color}35,#f9eaf0)`,
                          }}
                        >
                          {food.emoji}
                          <span style={{
                            position: "absolute",
                            top: "13px",
                            right: "13px",
                            background: "white",
                            color: "#b96c8b",
                            padding: "7px 10px",
                            borderRadius: "20px",
                            fontSize: "10px",
                            fontWeight: 800,
                          }}>
                            ★ {food.rating}
                          </span>
                        </div>

                        <div className="pb-card-content">
                          <Badge
                            label={food.tag}
                            color={food.category === "Healthy" ? "#579477" : "#c66f91"}
                          />

                          <h3>{food.name}</h3>

                          <div style={{
                            color: "#a28d99",
                            fontSize: "10px",
                          }}>
                            {food.category} · {food.time}
                          </div>

                          <p>{food.description}</p>

                          <div style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: "10px",
                          }}>
                            <strong style={{
                              fontSize: "19px",
                              color: "#654456",
                            }}>
                              ₹{food.price}
                            </strong>

                            <span style={{
                              color: "#669477",
                              fontSize: "10px",
                              fontWeight: 700,
                            }}>
                              Fresh choice
                            </span>
                          </div>

                          <button
                            className="pb-detail-button"
                            onClick={() => navigate(`/items/${food.id}`)}
                          >
                            View Details →
                          </button>
                        </div>
                      </article>
                    ))}
                  </main>
                ) : (
                  <div className="pb-state">
                    <div style={{ fontSize: "38px" }}>🍃</div>
                    <h3>No matching food found</h3>
                    <p style={{ color: "#9b8792", fontSize: "12px" }}>
                      Try another search or select a different category.
                    </p>
                    <button onClick={() => {
                      setSearch("");
                      setCategory("All");
                      updateFilters("", "All");
                    }}>
                      Clear Filters
                    </button>
                  </div>
                )}
              </>
            )}
          </>
        )}

        {/* DEMO ERROR TEST */}
        {!isDetailPage && (
          <div style={{
            marginTop: "22px",
            display: "flex",
            justifyContent: "flex-end",
          }}>
            <button
              onClick={() => setShouldFail((previous) => !previous)}
              style={{
                border: "1px solid #eadce3",
                background: "white",
                borderRadius: "9px",
                padding: "9px 13px",
                color: "#98758a",
                fontSize: "10px",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              {shouldFail ? "Disable Error Test" : "Test Error State"}
            </button>
          </div>
        )}

        {/* FOOTER */}
        <footer className="pb-footer">
          PINKBERRY © 2026 · GOOD FOOD, GOOD MOOD.
        </footer>
      </div>
    </div>
  );
}
