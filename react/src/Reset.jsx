import { UserContext } from "./context/ResetContext";
import { useContext } from "react";

export default function ResetName (){
    const{name,setName,reset} =useContext(UserContext)
    console.log("render ho raha hai", name);
    return (
        <>
         <h1>{name}</h1>
            <button onClick={()=>setName('hello how are you')}>
                click
            </button>
            <button onClick={()=>reset()}>
                resetbutton
            </button>
            
        </>
    )
}