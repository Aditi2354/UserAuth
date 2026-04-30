import { useContext } from "react";
import { AuthContext } from "./context/Logincontext";

export default function UserLogin(){
    const {login,logout,user} =useContext(AuthContext)
    return (
        <div>

            <h1>Auth User Context API</h1>
            {
                user ? (
                   <>
                     <p>welcome ,{user.name}</p>
                    <button onClick={logout}>Logout</button>
                   </>
                ):
             <>
                <p>please Login</p>
                <button onClick={login}>Login</button>
             </>
            }
        </div>
    )
}