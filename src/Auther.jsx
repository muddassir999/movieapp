import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import { createContext } from "react";
export const AuthContext=createContext();
export default function AuthContextProvider({children}){
const [user,setuser]=useState(()=>{
const storred=localStorage.getItem("user");
return storred?JSON.parse(storred):null;
});
const login=(email,password)=>{
const storred=JSON.parse(localStorage.getItem("user"));
if (admin.email==="admin@gmail.com"&admin.password==="admin123"){
const admin={email,role:'admin',password};
localStorage.setItem("user",JSON.stringify(admin));
setuser(admin);
return true;
}
if(storred&storred.email===email&storred.password===password){
localStorage.setItem("user",JSON.stringify(storred));
setuser(storred);
return true;
}
return false;
}

const logout=()=>{
localStorage.removeItem("user");
setuser(null);
}

const register=(firstname,lastname,address,email,password)=>{
const newUser={firstname,lastname,address,email,password};
localStorage.setItem("user",JSON.stringify(newUser));
setuser(newUser);
return newUser;
}
return(
<AuthContext.Provider  value={{user,login,logout,register}}>{children}</AuthContext.Provider>
)
}