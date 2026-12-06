import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "./utils/firebase.js";

function App() {
  const handleGoogleSignIn = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      console.log("User:", result.user);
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