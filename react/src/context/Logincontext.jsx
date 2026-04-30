import { createContext } from "react";
import { useState } from "react";

export const AuthContext= createContext()

export function AuthProvider ({children}){
const[user,setUser] =useState(null)
const login =() =>{
    setUser({name: "Aditi"})
}
const logout = ()=>{
    setUser(null)
}
return (
    <AuthContext.Provider value={{user,login,logout}}>
   {children}
    </AuthContext.Provider>
)

}

