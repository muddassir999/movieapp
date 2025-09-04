import React, { useState} from "react";
import './star.css'
export default function MovieRating({ movieId }) {
  const [rating, setRating] = useState(
    () => Number(localStorage.getItem(`rating_${movieId}`)) || 0
  );

  const apiKey = `7942137f0c534dc753e2405287fa55b1`; 
  const sessionId = localStorage.getItem("session_id");

  const handleRate = async (starValue) => {
    if(!sessionId){
      <p>please login first</p>
    }
    const tmdbValue = starValue * 2;

    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/movie/${movieId}/rating?api_key=${apiKey}&session_id=${sessionId}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json;charset=utf-8" },
          body: JSON.stringify({ value: tmdbValue }),
        }
      );
      const data = await res.json();
      console.log("Rating response:", data);
  console.log('clicked');
      if (data.success) {
       setRating(starValue);
        localStorage.setItem(`rating_${movieId}`, starValue);
      }
    } catch (err) {
      console.error("Rating error:", err);
    }
  };

  return (
    <div className="starRating">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          style={{
            cursor: "pointer",
            color: star <= rating ? "gold" : "gray",
            fontSize: "28px",
          }}
          onClick={() => handleRate(star)}
        >★
        </button>
      ))}
    </div>
  );
}
