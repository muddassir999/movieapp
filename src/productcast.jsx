import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { path } from "./api";
import "./cast.css"

async function CastList(id) {
  const url = path.getCastList(id);
  const res = await fetch(url);
  return await res.json();
}

export default function MovieCasts() {
  const { id } = useParams();
  const { data, status, error } = useQuery({
    queryKey: ["CastMovie", id],
    queryFn: () => CastList(id),
  });

  if (status === "error") return <p>{error.message}</p>;
  if (status === "pending") return <p>Loading...</p>;

  return (
    <div className="cast-container">
      <h2 className="title">Top Cast</h2>
      <ul className="cast-list">
        {data?.cast?.slice(0, 6).map((cast) => (
          <li key={cast?.id} className="cast-card">
            <img
              src={`https://image.tmdb.org/t/p/w500${cast?.profile_path}`}
              alt={cast?.original_name}
              className="cast-img"
            />
            <h3 className="cast-name">{cast?.original_name}</h3>
            <p className="cast-character">as {cast?.character}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
