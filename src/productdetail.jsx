import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { Fetchdata } from "./api/useApi.jsx";
import Overview from "./Productoverview.jsx";
import MovieRelated from "./ProductRelated.jsx";
import MovieCasts from "./productcast.jsx";
import "./productdetails.css"
import MovieRating from "./starrating.jsx";
import loader from './loader.gif'
export default function ProductDetails(){
const apikey=`7942137f0c534dc753e2405287fa55b1`;
const {id}=useParams();
const Moviedetailsaction={
  select:(data)=>{
    return data
  }
}
const {status,data,error,isFetching}=Fetchdata(
["moviedetails",id],`/movie/${id}?api_key=${apikey}`,Moviedetailsaction)
console.log(data);
if (status==="error")return<p>{error.message}</p>
return(
  isFetching?(
<div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",zIndex:999}}>
  <img src={loader} alt="title"></img>
</div>
  ):(
  <div>
   <div className="productoverview">
   <Overview/>
   </div>
   <div className="productdetails">
    <h1>{data?.title}</h1>
    <img src={`https://image.tmdb.org/t/p/w500${data?.poster_path}`}/>
    <h3>{data?.release_date}</h3>
    <h5>{data?.popularity}</h5>
    <div>
    <MovieRating movieId={id}/>
    </div>
    </div>
    <div>
      <MovieCasts/>
    </div>
    <div className="related">
      <MovieRelated/>
    </div>
   </div>
  )
)
}