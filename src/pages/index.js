// pages/index.js

import React from 'react';
import { useState } from 'react';
import { useRouter } from 'next/router';

const Login = () => {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const toggleShowPassword = () => {
    setShowPassword((prev) => !prev);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password === process.env.NEXT_PUBLIC_APPROVE_PASSWORD) {
      const expiryTime = new Date().getTime() + 60 * 60 * 1000; // 1 jam
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("loginExpiry", expiryTime.toString());

      router.push("/main")
    } else {
      alert("Password salah!");
    }

    console.log("Password entered:", password);
  };

  return (
    <div className='flex bg-gray-300 items-center min-h-screen justify-center'>
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md"
      >
        <p className="text-lg text-black font-medium text-center">Masukkan password:</p>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 pr-10 text-black border border-gray-400 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Password"
          />
          <button
            type="button"
            onClick={toggleShowPassword}
            className="absolute inset-y-0 right-0 px-3 flex items-center text-black cursor-pointer focus:outline-none"
          >
            <i className={`${showPassword ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye'}`}></i>
          </button>
        </div>
        <button
          type="submit"
          className="mt-2 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition-colors"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;