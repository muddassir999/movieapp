import { createContext } from "react";
import { useState } from "react";
export const AuthContext=createContext();
export function AuthContextProvider({children}){
const [user,setuser]=useState(()=>{
const storred=localStorage.getItem('user');
return storred?JSON.parse(storred):null;
});
const login=(email,password)=>{
const storred=localStorage.getItem('register');
const admin={name:"admin",email,role:'admin'};
if(admin.email==="admin@123.com"&&admin.password==="admin123"){
localStorage.setItem('user',JSON.stringify(admin));
setuser(admin);
}
if(storred&&storred.email===email&&storred.password===password){
localStorage.setItem('user',JSON.stringify(storred));
setuser(storred);
return true;
}
return false;
}
const logout=()=>{
localStorage.removeItem('user');
setuser(null);    
}
const register=(firstname,lastname,address,email,password)=>{
const newUser={firstname,lastname,address,email,password}
localStorage.setItem('register',newUser);
}
return(
<AuthContext.Provider  value={{user,register,login,logout}}>{children}</AuthContext.Provider>
)
}