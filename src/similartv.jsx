import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { path } from "./api";
import { Link } from "react-router-dom";
import "./related.css"; 

async function Related(id) {
  const url = path.gettvrelated(id);
  const res = await fetch(url);
  return await res.json();
}

export default function MovieRelated() {
  const { id } = useParams();
  const { data, status, error } = useQuery({
    queryKey: ["tvRelated", id],
    queryFn: () => Related(id),
  });
  if (status === "pending") return <p>Loading...</p>;
  if (status === "error") return <p>{error.message}</p>;
  return (
    <div className="related-container">
      <h2 className="related-title">Related Movies</h2>
      <ul className="related-list">
        {data?.results?.slice(0, 6).map((movie) => (
          <li key={movie?.id} className="related-card">
            <Link to={`/Aboutus/${movie?.id}`}>
            <img
              src={`https://image.tmdb.org/t/p/w500${movie?.poster_path}`}
              alt={movie?.original_title}
              className="related-img"
            />
            </Link>
            <h3 className="related-names">{movie?.original_title}</h3>
          </li>
        ))}
      </ul>
    </div>
  );
}
