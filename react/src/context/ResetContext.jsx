import { createContext } from "react"
import { useState } from "react"

export const UserContext = createContext()

export function UserProvider ({children}){
    const[name,setName] =useState(null)

    const reset = () =>{
        setName("")
    }
    return(
        <UserContext.Provider value={{name,setName,reset}}>
       {children}
        </UserContext.Provider>
    )
}