import { useState } from "react";
import { Link } from "react-router-dom";
import { Fetchdata } from "./api/useApi";
import loader from "./loader.gif";
import { useOutletContext } from "react-router-dom";
import "./ovie.css";
export default function MoviesList(){
const apikey=`7942137f0c534dc753e2405287fa55b1`;
const [page,setpage]=useState(1);
const {searchquery}=useOutletContext();
const endpoint=searchquery?`/search/movie?api_key=${apikey}&page=${page}&query=${encodeURIComponent(searchquery)}`:`/movie/popular?api_key=${apikey}&page=${page}`;
const action={
 onSuccess:(data)=>data,
 enabled:true,
}

const {status,data,error,isFetching}=Fetchdata(
  ["movies",page,searchquery],endpoint,action
);

const total_page=data?.total_pages;
if(status.error==="error")return<p>{error.message}</p>;
  return (
    isFetching?
    <div style={{position:"absolute",left:"50%",top:"50%",transform:"translate(-50%,-50%)",zIndex:999}}>
      <img src={loader} alt="title"></img>
    </div>
    :
    <div>
      <ul>
        {data?.results?.slice(0, 8)?.map((movie) => (
          <li key={movie?.id}>
            <Link to={`/product/${movie?.id}`}>
              <img
                src={`https://image.tmdb.org/t/p/w500${movie?.poster_path}`}
                alt={movie?.original_title}
              />
            </Link>
            <h1>{movie?.original_title}</h1>
            <h3>Popularity: {movie?.popularity}</h3>
            <h5>ReleaseDate: {movie?.release_date}</h5>
          </li>
        ))}
      </ul>

      <div className="pagination">
        <span>Page {page}</span>
        <button disabled={page===1} onClick={()=>setpage((p)=>Math.max(p -1,1))}>
          Prev
        </button>
        <button disabled={page===total_page} onClick={()=>setpage((p)=>Math.min(p + 1, total_page))}>Next</button>
      </div>
    </div>
  );
}
