
import './App.css'
import UserLogin from './User'
import { AuthProvider } from './context/Logincontext'
function App() {
 
  return (
   <>
   <AuthProvider>
    <UserLogin/>
   </AuthProvider>
   </>
  )
}

export default App
