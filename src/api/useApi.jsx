import React from "react";
import { queryOptions,useQuery } from "@tanstack/react-query";
const fetchproduct=async(endpoint)=>{
const url=`https://api.themoviedb.org/3${endpoint}`;
const res=await fetch(url);
return res.json();
}
export const Fetchdata=(name,endpoint,action)=>{
    return useQuery(queryOptions({
    queryKey:[name],queryFn:async()=>{
    return fetchproduct(endpoint);
    },
    ...{...action,retry:false}
    })
    )}
