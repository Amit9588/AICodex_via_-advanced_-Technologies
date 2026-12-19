
// { useState } from "react";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "./../utils/firebase.js";
import api from "./../utils/axios.js";
import { FcGoogle } from "react-icons/fc";
import { useDispatch, useSelector } from "react-redux";
import { setUserdata } from "../redux/userSlice.js";

function Home() {
    const {userData}=useSelector(state=>state.user)
    const dispatch=useDispatch()
    const handleLogin = async (token) => {
  try {
    const { data } = await api.post("api/auth/login", { token });

    console.log("Backend response:", data);
    dispatch(setUserdata(data.user ?? data));

  } catch (error) {
    console.error("Status:", error.response?.status);
    console.error("Backend error:", error.response?.data);
    console.error("Full error:", error);
  }
};


    const handleGoogleSignIn = async () => {
        const data = await signInWithPopup(auth, googleProvider)
        const token = await data.user.getIdToken()
        console.log(token)
        await handleLogin(token)
        console.log(data)
    }

  return (
    <div className="h-screen w-full flex items-center justify-center bg-[#050607] text-white overflow-hidden">
    {!userData && <div className="w-[340px] max-w-[calc(100%-32px)] bg-[#111318] border border-white/[0.08] rounded-xl px-4 py-4 flex flex-col gap-1">

        <h2 className="text-[12px] font-semibold text-slate-100 tracking-tight">
          Welcome to AI Cortex
        </h2>

        <p className="text-[13px] text-slate-500">
          Please login to continue using the app.
        </p>

        <button
          className="w-full flex items-center justify-center gap-3 py-[11px] rounded-xl text-sm font-medium text-white
          bg-gradient-to-br from-indigo-500 to-violet-700
          hover:from-indigo-400 hover:to-violet-600
          active:from-indigo-600 active:to-violet-800
          border border-indigo-500/30
          shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50
          transition-all duration-150 cursor-pointer select-none
          disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={handleGoogleSignIn}
        >
          <FcGoogle size={16} />
          Continue with google
        </button>

      </div>}
  
    </div>
  );
}

export default Home;
