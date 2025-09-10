import { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import RecipeGrid from "../components/RecipeGrid";
import { fetchRecipes } from "../services/api";
import '/styles.css'

const PAGE_LIMIT = 12;

export default function App() {
  const [recipes, setRecipes] = useState([]);
  const [skip, setSkip] = useState(0);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const page = Math.floor(skip / PAGE_LIMIT) + 1;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_LIMIT));

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setErr("");

    fetchRecipes({ limit: PAGE_LIMIT, skip })
      .then((data) => {
        if (!isMounted) return;
        setRecipes(data.recipes || []);
        setTotal(data.total || 0);
      })
      .catch((e) => {
        if (!isMounted) return;
        setErr(e?.message || "Failed to load recipes");
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [skip]);

  const next = () => {
    if (page < totalPages) setSkip(skip + PAGE_LIMIT);
  };
  const prev = () => {
    if (page > 1) setSkip(skip - PAGE_LIMIT);
  };

  return (
    <>
      <Header />

      <main className="container main">
        <div className="toolbar">
          <h2>Latest Recipes</h2>
          <div className="pager">
            <button onClick={prev} disabled={page === 1}>
              ← Prev
            </button>
            <span className="page-chip">
              Page {page} / {totalPages}
            </span>
            <button onClick={next} disabled={page === totalPages}>
              Next →
            </button>
          </div>
        </div>

        {loading && <div className="status">Loading recipes…</div>}
        {err && <div className="status error">{err}</div>}
        {!loading && !err && <RecipeGrid recipes={recipes} />}
      </main>

      <Footer />
    </>
  );
}
