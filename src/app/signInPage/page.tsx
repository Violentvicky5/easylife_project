"use client";
import React, { useState } from "react";
import Link from "next/link";

const SignInPage = () => {
  const [userName, setuserName] = useState("");
  const [passWord, setpassWord] = useState("");
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("username ", userName, "password ", passWord);
  };
  return (
    <form
      onSubmit={handleSubmit}
      className="flex justify-center items-center min-h-screen"
    >
      <div className="bg-white p-3 rounded-xl shadow-2xl w-80">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-700">
          Sign In
        </h2>

        <div className="mb-4">
          <label
            htmlFor="userName"
            className="block text-sm font-medium text-gray-600 mb-1"
          >
            Username
          </label>
          <input
            type="text"
            id="userName"
            value={userName}
            onChange={(e) => setuserName(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="mb-6">
          <label
            htmlFor="passWord"
            className="block text-sm font-medium text-gray-600 mb-1"
          >
            Password
          </label>
          <input
            type="password"
            id="passWord"
            value={passWord}
            onChange={(e) => setpassWord(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <button className="w-full bg-emerald-500 text-white py-2 rounded-lg hover:bg-emerald-600 transition">
          Sign In
        </button>

        <p className="text-center mt-4 text-sm  text-gray-700 ">
          <Link
            href="/signUpPage"
            className="text-black-500 hover:underline hover:text-emerald-500"
          >
            SignUp
          </Link>
        </p>
      </div>
    </form>
  );
};

export default SignInPage;
