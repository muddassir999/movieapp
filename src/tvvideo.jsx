import React from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { path } from "./api";
import "./video.css"
async function Video_Url(id) {
const url=path.gettvvideo(id);
const res=await fetch(url);
if(!res.ok)throw new Error("failed to fetch videos");
return res.json();
}
export default function TvVideo(){
const {id}=useParams();
const {data,status,error}=useQuery({
    queryKey:["videos",id],
    queryFn:()=>Video_Url(id),
});
if(status==="loading")return<p>Fetching...</p>
if(status==="error")return<p>{error.message}</p>
const video=data?.results?.[0];
const videoUrl=video?`https://www.youtube.com/embed/${video.key}`:null;
return(
    <div className="video-wrapper">
    {videoUrl?(
     <iframe
     width="560"
     height="315"
     src={videoUrl}
     title={video.name}
     allow="accelerometer;autoplay;clipboard-write;encrypted-media;gyroscope;picture-in-picture"
     allowFullScreen
     ></iframe>
    ):(
    <p>no favorite video</p> 
    )
    }
    </div>
)
}

  

