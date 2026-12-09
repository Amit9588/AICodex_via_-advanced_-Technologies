import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "./utils/firebase.js";
import api from "./utils/axios.js";

function App() {

const handlelogin = async (token) => {
  try{
    const {data}  = await api.post('auth/login', { token });
  }catch (error) {
    console.log("Login error:", error);
  }
} 
  
  const handleGoogleSignIn = async () => {
    try {
      const data = await signInWithPopup(auth, googleProvider);
      const token =  await data.user.getIdToken();
      console.log("Token:", token);
      await handlelogin(token);
      console.log("Login successful", data);
      
      console.log("User:", data.user);
    } catch (error) {
      console.error("Google Sign-in Error:", error);
    }
  };

  return (
    <div className="bg-black h-screen flex items-center justify-center">
      <button
        onClick={handleGoogleSignIn}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Continue with Google
      </button>
    </div>
  );
}

export default App;