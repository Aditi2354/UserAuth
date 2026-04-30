
import './App.css'
import UserLogin from './User'
import { AuthProvider } from './context/Logincontext'
import { UserProvider } from './context/ResetContext'
import ResetName from './Reset'
function App() {
 
  return (
   <>
   <AuthProvider>
    <UserLogin/>
   </AuthProvider>
   <>
   <br></br>
   <br></br>
    <div>
      <UserProvider>
        <ResetName/>
      </UserProvider>
    </div>
   </>
   </>
  )
}

export default App
