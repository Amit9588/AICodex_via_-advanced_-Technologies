import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "./utils/firebase.js";
import api from "./utils/axios.js";
import Home from "./pages/Home.jsx";
import { useEffect } from "react";
import getCurrentUser from "./features/getcurrentuser.js";

function App() {
useEffect(()=>{
  const getUser = async() =>{
    await getCurrentUser()
  }
  getUser()
},[])

  return (          // ← add this
    <>
      <Home />
    </>
  )
}   
export default App;