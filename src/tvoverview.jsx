import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { path } from "./api";
import { useState } from "react";
import TvVideo from "./tvvideo";
import "./o.css"
const API_KEY = "7942137f0c534dc753e2405287fa55b1";
async function MovieOverview(id) {
const url=path.gettvdetails(id);
const res=await fetch(url);
return await res.json();
}
export default function TvOverview(){
const sessionId=localStorage.getItem('session_id');
const accountId=localStorage.getItem('account_id');
console.log('accountid',accountId);
console.log('session',sessionId);
const {id}=useParams();
const [video,setvideo]=useState(false);
const {data,status,error}=useQuery({
queryKey:["movie",id],
queryFn:()=>MovieOverview(id)
})
const handleFavorite=async()=>{
const url=`https://api.themoviedb.org/3/account/${accountId}/favorite?api_key=${API_KEY}&session_id=${sessionId}`;
const res=await fetch(url,{
method:'POST',
headers:{'content-Type':'application/json'},
body:JSON.stringify({
media_type:'tv',
media_id:id, 
favorite:true,
})
});
const result=await res.json();
console.log("Add favorite response:", result);
alert(result.status_message);
}

const handleFavoriteLogout=async()=>{
const url=`https://api.themoviedb.org/3/account/${accountId}/favorite?api_key=${API_KEY}&session_id=${sessionId}`;
const res=await fetch(url,{
method:'POST',
headers:{'content-Type':'application/json charset-utf:8'},
body:JSON.stringify({
media_type:"tv",
media_id:id,
favorite:false, 
})
})    
const result=await res.json();
console.log('Remove favorite response:',result);
alert(result.status_message);
}

if(!sessionId||!accountId){
<p>please Login first</p>
}
if(status.error===error)return<p>{error.message}</p>
if(status==="pending")return<p>Fetching</p>
return(
<div className="Overview">
<p>{data?.overview}</p>
<div className="video-fav-container">
 <button onClick={()=>setvideo(!video)}>{video?'hide video':'show video'}</button> 
 {video&&(
 <TvVideo/>
 )}
</div>
<div className="button-fav">
    <button onClick={handleFavorite}>❤️</button>
    <button onClick={handleFavoriteLogout} >❌</button>
</div>
 </div>
)
}