import React from "react";
import { useContext } from "react";
import { AutherContext } from "./AuthorProvider";
function Navbar(){
const {isslogin,login,logout}=useContext(AutherContext);
{isslogin?(
<button onClick={login}>login</button>   
):(
<button onClick={logout}>logout</button>    
)
}
}
export default Navbar;