
import { useParams } from "react-router-dom";
import TvOverview from "./tvoverview.jsx";
import TvCasts from "./casttv.jsx";
import TvRelated from "./similartv.jsx";
import TvRating from "./tvstarrating.jsx";
import loader from "./loader.gif";
import { Fetchdata } from "./api/useApi.jsx";
import './tv.css';
export default function TvdetailsList(){
const apikey=`7942137f0c534dc753e2405287fa55b1`;
const {id}=useParams();
const Tvdetials={
onSuccess:(data)=>{
return data;
}
}
const {status,data,error,isFetching}=Fetchdata(
["Tvdetails",id],`/tv/${id}?api_key=${apikey}`,Tvdetials
)
console.log(data);
if(status==="error")return<p>{error.message}</p>
return(
isFetching?(
  <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",zIndex:"999"}}>
    <img src={loader} alt="title"></img>
  </div>  
):(
<div>
<div className="tvOverview">
<TvOverview/>
</div>
<div className="tvdetails">
<h1>{data?.original_name}</h1>
<img src={`https://image.tmdb.org/t/p/w500${data?.poster_path}`} alt={data?.original_name}/>
<h2>`Popularity:{data?.popularity}`</h2>
<h3>`Release:{data?.first_air_date}`</h3>
<div className="StarRating">
<TvRating tvid={id}/>
</div>
</div>
<div>
    <TvCasts/>
</div>
<div>
    <TvRelated/>
</div>
</div>
)
)
}