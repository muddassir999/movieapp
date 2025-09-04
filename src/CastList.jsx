import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import { useParams } from "react-router-dom";
export default function Cast(){
const[cast,setcast]=useState([]);
const {id}=useParams();
const apikey= `7942137f0c534dc753e2405287fa55b1`;
useEffect(()=>{
async function CastList(){
const Cast_List=`https://api.themoviedb.org/3/movie/${id}/credits?api_key=${apikey}`;
const res=await fetch(Cast_List);
const data=await res.json();
console.log(data);
setcast(data.cast)    
};
CastList();
},[id]);
return(
    <div className="cast-container">
    <h2 className="cast-title">Cast</h2>
    <ul className="cast-list">
     {cast.slice(0,7).map((cast)=>{
      return <li key={cast.id} className="cast-item">
   <img
   className="cast-image"
  src={
    cast.profile_path
      ? `https://image.tmdb.org/t/p/w300${cast.profile_path}`
      : "/no-poster.png"
  }
  alt={cast.title}
/>
      <h2 className="cast-name">{cast.name}</h2>
      </li>  
     })}   
    </ul>
    </div>
)
}