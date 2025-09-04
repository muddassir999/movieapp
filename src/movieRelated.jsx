import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import { useParams } from "react-router-dom";
export default function MovieRelated(){
const[related,setrelated]=useState([]);
const apikey=`942137f0c534dc753e2405287fa55b1`;
const {id}=useParams();
useEffect(()=>{
async function MovieRelated() {
const movie_related=`https://api.themoviedb.org/3/movie/${id}/similar?api_key=${apikey}`;
const res=await fetch(movie_related);
const data=await res.json();
console.log(data);
setrelated(data.results);
}
MovieRelated();
},[id])
return(
    <div>
    <ul>
    {related.map((related)=>{
        return <li key={related.id}>
         <img
   className="cast-image"
  src={
    related.poster_path
      ? `https://image.tmdb.org/t/p/w300${related.poster_path}`
      : "/no-poster.png"
  }
  alt={related.title}
/>
<h2>{related.original_title}</h2>
        </li>
    })}
    </ul>
    </div>
)
}