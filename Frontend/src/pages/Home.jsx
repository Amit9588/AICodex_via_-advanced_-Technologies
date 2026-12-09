import react from "react";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "./../utils/firebase.js";
import api from "./../utils/axios.js";



function Home() {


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
      <div className ="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
        <div className="bg-white p-8 rounded-lg">
          <h2 className="text-xl font-bold mb-4">Welcome to Our App</h2>
          <p className="text-gray-600 mb-4">Please sign in to continue.</p>
          <button
            onClick={handleGoogleSignIn}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Continue with Google
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;