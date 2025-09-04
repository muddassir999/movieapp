import React from "react";
import { useState } from "react";
import { Fetchdata } from "./api/useApi";
export default function Upcoming_List(){
const [upcoming,setupcoming]=useState([]);
const upcomingAction={
onSuccess:(data)=>{
return data;
}    
}
const {status,data,error}=Fetchdata(
"upcomming","/movie/upcomming",upcomingAction
)
if (status.error)return<p>{error.message}</p>
if (status==="pending")return<p>Loading</p>
return(
<div>
    <ul>
   {data?.map((upcoming)=>{
    return <li key={upcoming.id}>
        <img src={`https://images.tmdb.org/t/p/${upcoming.poster_path}`}/>
        <h2>{upcoming.original_title}</h2>
        <h3>Popularity: {upcoming.popularity}</h3>
        <h4>Release Date:{upcoming.release_date}</h4>
    </li>
   })} 
   </ul>
</div>
)
}