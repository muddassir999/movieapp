import React, { Children } from "react";
import { createContext } from "react";
import { useState } from "react";
import { logout } from "./Authertext";
export const AutherContext=createContext();
export const AuthProvider=({children})=>{
const[issloggin,setloggin]=useState(false);
const login=()=>setloggin(true);
const logout=()=>setloggin(false);
return (
    <AutherContext.Provider value={{issloggin,login,logout}}>
        {children}
    </AutherContext.Provider>
)
}