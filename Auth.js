import { error } from "ajv/dist/vocabularies/applicator/dependencies";
import axios from "axios";
const api=axios.create({
 Base_Url:process.env.REACT_APP_API_BASE_URL,
 headers:{
   "Content-Type":'appilication/json',
 }
})
api.interceptors.request.use((config)=>{
const apiKey=process.env.REACT_APP_MOVIES_KEY;
if (apiKey){
config.headers['Authorization']=`Bearer ${apiKey}`;
}
return config;
})
api.interceptors.request.use(
(response)=>response,
(error)=>{
alert("error can be done");
console.log(error);
}
);
export default api;