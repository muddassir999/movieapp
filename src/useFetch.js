import { useQuery } from "@tanstack/react-query";
export default function UseFetch(key,url,enable=true){
const fetchdata=async()=>{
const res=await fetch(url);
return await res.json();   
}
return useQuery({
queryKey:Array.isArray(key)?key:[key],
queryFn:fetchdata,
enable
})
}