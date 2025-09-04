const moviesBaseUrl = process.env.REACT_APP_MOVIES_URL;
const moviesApiKey = process.env.REACT_APP_MOVIES_KEY;
const tvBaseUrl = process.env.REACT_APP_TV_URL;
export const favriote={
addfavriote:async ({sessionId,acc,mediaType,mediaId})=>{
const url = `${moviesBaseUrl}/account/${acc}/favorite?api_key=${moviesApiKey}&session_id=${sessionId}`;
const res=await fetch(url,{
method:'POST',
headers:{'content-Type':'application/json'},
body:JSON.stringify({media_type:mediaType,media_id:mediaId,favriote:true})
})
return  res.json()
},
removefavriote:async({sessionId,acc,mediaType,mediaId}) =>{
const url = `${moviesBaseUrl}/account/${acc}/favorite?api_key=${moviesApiKey}&session_id=${sessionId}`;
const res=await fetch(url,{
method:"POST",
headers:{'content-Type':'application/json'},
body:JSON.stringify({media_type:mediaType,media_id:mediaId,favriote:false})
})
return res.json();
},
getmovie:async({sessionId,acc})=>{
const url = `${moviesBaseUrl}/account/${acc}/favorite/movies?api_key=${moviesApiKey}&session_id=${sessionId} 
`;
const res=await fetch(url);
return res.json();
},
gettv:async({sessionId,acc})=>{
const url=`${tvBaseUrl}/account/${acc}/favriote/movies?api_key=${moviesApiKey}&session_id=${sessionId}`;
const res=await fetch(url);
return res.json();
}
}
