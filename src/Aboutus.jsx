import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Fetchdata } from "./api/useApi";
import { useOutletContext } from "react-router-dom";
import loader from "./loader.gif";
export default function AboutusPage(){
const [page,setpage]=useState(1);
const {searchquery}=useOutletContext();
const apikey=`7942137f0c534dc753e2405287fa55b1`;
const endpoint=searchquery?`/search/tv?api_key=${apikey}&page=${page}&query=${encodeURIComponent(searchquery)}`:`/tv/popular?api_key=${apikey}&page=${page}`;

const Tvaction={
  select:data=>data,
  enabled:true,
  }

const {status,data,error,isFetching}=Fetchdata(
["tv",page,searchquery],endpoint,Tvaction
)
const total_pages=data?.total_pages;
return(
  isFetching?
  <div style={{position:"absolute",left:"50%",top:"50%",transform:"translate(-50%,-50%)",zIndex:999}}>
  <img src={loader} alt="title"></img>
  </div>
  :
  <div className="tv">
<ul>
  {data?.results?.slice(0,8)?.map((movie)=>{
    return <li key={movie?.id}>
      <Link to={`/Aboutus/${movie?.id}`}>
       <img src={`https://image.tmdb.org/t/p/w500${movie?.poster_path}`} alt={movie?.original_name}/>
      </Link>
      <h1>{movie?.original_name}</h1>
      <p>`Release:{movie?.first_air_date}`</p>
      <p>`Popularity:{movie?.popularity}`</p>
    </li>
  })}
</ul>
<div className="pagination">
  <span>Page {page}</span>
  <button disabled={page===1} onClick={()=>setpage((p)=>p-1)}>prev</button>
  <button disabled={page===total_pages} onClick={()=>setpage((p)=>p+1)}>next</button>
</div>
</div>
)



}