import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useOutletContext } from "react-router-dom";
import loader from "./loader.gif"
export default function Home() {
  const apikey = `7942137f0c534dc753e2405287fa55b1`;
  const [combined, setCombined] = useState([]);
  const [page, setPage] = useState(1);
  const searchquery=useOutletContext();
 const [loading,setloading]=useState(false);
  useEffect(() => {
const searchLoader = async () => {
       if (!searchquery) return;
       setloading(true);
      try{
      const movieurl = `https://api.themoviedb.org/3/search/movie?api_key=${apikey}&query=${encodeURIComponent(
        searchquery
      )}`;
      const tvurl = `https://api.themoviedb.org/3/search/tv?api_key=${apikey}&query=${encodeURIComponent(
        searchquery)}`;
      const [movieRes, tvRes] = await Promise.all([fetch(movieurl), fetch(tvurl)]);
      const moviedata = await movieRes.json();
      const tvdata = await tvRes.json();

      const com = [
        ...(moviedata.results || []).map((m) => ({ ...m, media_type: "product" })),
        ...(tvdata.results || []).map((t) => ({ ...t, media_type: "Aboutus" })),
      ];
      setCombined(com);
    }catch(error){
     console.log("Movies Fetching Error",error)
    }finally{
     setloading(false); 
    }
    };

    searchLoader();
  }, [searchquery]);
  useEffect(() => {
  const fetchdata = async () => {
    setloading(true);
    try{
      const movieUrl = `https://api.themoviedb.org/3/movie/popular?api_key=${apikey}&page=${page}`;
      const tvUrl = `https://api.themoviedb.org/3/tv/popular?api_key=${apikey}&page=${page}`;

      const [movieRes, tvRes] = await Promise.all([fetch(movieUrl), fetch(tvUrl)]);
      const moviedata = await movieRes.json();
      const tvdata = await tvRes.json();

      const merged =[
        ...(moviedata.results || []).map((m) => ({ ...m, media_type: "product" })),
        ...(tvdata.results || []).map((t) => ({ ...t, media_type: "Aboutus" })),
      ];
      setCombined(merged);
      setloading(true);
    }catch(error){
    console.log("Tv Error Fetching",error); 
  }finally{
     setloading(false)
    };
    };

    fetchdata();
  }, [page, searchquery]);

  return (
    <div>
      {loading?(
       <div style={{position:"absolute",left:"50%",top:"50%",transform:"translate(-50%,-50%)",zIndex:"999"}}>
        <img src={loader} alt="title"></img>
        </div>
      ):(
      <ul>
        {combined.slice(0, 20).map((com) => (
          <li key={`${com.media_type}-${com.id}`}>
            <Link to={`/${com.media_type}/${com.id}`}>
              <img
                src={`https://image.tmdb.org/t/p/w500${com.poster_path}`}
                alt={com.original_title || com.name}
              />
            </Link>
            <h1>{com.original_title || com.name}</h1>
            <h3>Popularity: {com.popularity}</h3>
            <h3>Release: {com.release_date || com.first_air_date}</h3>
          </li>
        ))}
      </ul>
      )}
      {searchquery && (
        <div className="pagination">
          <span>Page {page}</span>
          <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
            prev
          </button>
          <button onClick={() => setPage((p) => p + 1)}>next</button>
        </div>
      )}
    </div>

  );
}
