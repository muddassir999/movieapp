import React from "react";
import { useContext } from "react";
import { AutherContext } from "./AuthorProvider";
function Dashboard(){
const {isslogin}=useContext(AutherContext);
{isslogin?(
 <p>Welcomes the Dashboard</p>   
):(
 <p>Access to denied</p>   
)}
}
export default Dashboard;