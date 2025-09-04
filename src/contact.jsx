import React, { useState, useEffect } from "react";
import "./ovie.css";
import { Link, useOutletContext } from "react-router-dom";
import loaderGif from "./loader.gif";

export default function ContactPage() {
  const apikey = `7942137f0c534dc753e2405287fa55b1`;
  const sessionId = localStorage.getItem("session_id");
  const acc = localStorage.getItem("account_id");

  const [page, setPage] = useState(1);
  const { searchquery } = useOutletContext();
  const [favorite, setFavorite] = useState([]);
  const [loading, setLoading] = useState(false);

  // 🔹 Search movies + TV
  useEffect(() => {
    const searchLoader = async () => {
      if (!searchquery) return;
      setLoading(true);
      try {
        const movieUrl = `https://api.themoviedb.org/3/search/movie?api_key=${apikey}&query=${encodeURIComponent(
          searchquery
        )}&page=${page}`;
        const tvUrl = `https://api.themoviedb.org/3/search/tv?api_key=${apikey}&query=${encodeURIComponent(
          searchquery
        )}&page=${page}`;

        const [movieRes, tvRes] = await Promise.all([
          fetch(movieUrl),
          fetch(tvUrl),
        ]);
        const movieData = await movieRes.json();
        const tvData = await tvRes.json();

        const combined = [
          ...(movieData.results || []).map((m) => ({
            ...m,
            media_type: "movie",
          })),
          ...(tvData.results || []).map((t) => ({ ...t, media_type: "tv" })),
        ];

        setFavorite(combined);
      } catch (err) {
        console.error("Search error:", err);
      } finally {
        setLoading(false);
      }
    };

    searchLoader();
  }, [searchquery, page]); // 🔹 refetch on search or page change

  // 🔹 Load favorites from account
  useEffect(() => {
    const fetchFavorites = async () => {
      if (!sessionId || !acc) return;
      setLoading(true);
      try {
        const movieUrl = `https://api.themoviedb.org/3/account/${acc}/favorite/movies?api_key=${apikey}&session_id=${sessionId}&page=${page}`;
        const tvUrl = `https://api.themoviedb.org/3/account/${acc}/favorite/tv?api_key=${apikey}&session_id=${sessionId}&page=${page}`;

        const [movieRes, tvRes] = await Promise.all([
          fetch(movieUrl),
          fetch(tvUrl),
        ]);
        const movieData = await movieRes.json();
        const tvData = await tvRes.json();

        const moviesWithType = (movieData.results || []).map((m) => ({
          ...m,
          media_type: "movie",
        }));
        const tvWithType = (tvData.results || []).map((t) => ({
          ...t,
          media_type: "tv",
        }));

        setFavorite([...moviesWithType, ...tvWithType]);
      } catch (err) {
        console.error("Error fetching favorites:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  }, [sessionId, acc, page]);

  if (!sessionId || !acc) return <p>Please login first</p>;

  return loading ? (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        transform: "translate(-50%,-50%)",
        zIndex: 999,
      }}
    >
      <img src={loaderGif} alt="loading..." />
    </div>
  ) : (
    <div>
      <h2>My Favorites</h2>
      <ul>
        {favorite?.slice(0, 8)?.map((fav) => (
          <li key={`${fav?.media_type}-${fav?.id}`}>
            <Link to={`/${fav?.media_type}/${fav?.id}`}>
              <img
                src={`https://image.tmdb.org/t/p/w500${fav?.poster_path}`}
                alt={fav?.title || fav?.name}
                width="150"
              />
            </Link>
            <h3>{fav?.title || fav?.name}</h3>
          </li>
        ))}
      </ul>
      <div className="pagination">
        <span>Page {page}</span>
        <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
          Prev
        </button>
        <button onClick={() => setPage((p) => p + 1)}>Next</button>
      </div>
    </div>
  );
}
