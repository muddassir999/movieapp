import React, { useState, useEffect } from "react";
import './star.css'
export default function TvRating({ tvid }) {
  const [rating, setRating] = useState(
    () => Number(localStorage.getItem(`rating_${tvid}`)) || 0
  );

  const apiKey = `7942137f0c534dc753e2405287fa55b1`; 
  const sessionId = localStorage.getItem("session_id");

  const handleRate = async (starValue) => {
  
    const tmdbValue = starValue * 2;
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/tv/${tvid}/rating?api_key=${apiKey}&session_id=${sessionId}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json;charset=utf-8" },
          body: JSON.stringify({ value: tmdbValue }),
        }
      );
      const data = await res.json();
      console.log("Rating response:", data);

      if (data.success) {
        setRating(starValue);
        localStorage.setItem(`rating_${tvid}`, starValue);
      }
    } catch (err) {
      console.error("Rating error:", err);
    }
  };

  return (
    <div className="starRating">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          style={{
            cursor: "pointer",
            color: star <= rating ? "gold" : "gray",
            fontSize: "28px",
          }}
          onClick={() => handleRate(star)}
        >  ★
        </span>
      ))}
    </div>
  );
}
