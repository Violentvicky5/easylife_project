"use client";

import React, { useState } from "react";
import Link from "next/link";

const SignUpPage = () => {
  const [createUserName, setcreateUserName] = useState("");
  const [confirmcreateUserName, setconfirmcreateUserName] = useState("");
  const [createPassWord, setcreatePassWord] = useState("");
  const [confirmcreatePassWord, setconfirmcreatePassWord] = useState("");
  const handleCreateAccSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      createUserName === confirmcreateUserName &&
      createPassWord === confirmcreatePassWord
    ) {
      console.log(
        "userName=",
        createUserName,
        " account created dont forget your password"
      );
      setcreateUserName("");
      setconfirmcreateUserName("");
      setcreatePassWord("");
      setconfirmcreatePassWord("");
    }else{
      alert("usernames and passwords mismatch - re-enter username and password");
      console.log(createUserName," ",confirmcreateUserName, " ",createPassWord," ",confirmcreatePassWord);
    setcreateUserName("");
      setconfirmcreateUserName("");
      setcreatePassWord("");
      setconfirmcreatePassWord("");
    }
  };

  return (
    <form
      onSubmit={handleCreateAccSubmit}
      className="flex justify-center items-center min-h-screen"
    ><div className="bg-white p-3 rounded-xl shadow-2xl w-80">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-700">
          Create Account
        </h2>

        <div className="mb-4">
          <label
            htmlFor="createUserName"
            className="block text-sm font-medium text-gray-600 mb-1"
          >
            Create UserName
          </label>
          <input
            type="text"
            id="createUserName"
            value={createUserName}
            onChange={(e) => setcreateUserName(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
         <div className="mb-4">
          <label
            htmlFor="confirmcreateUserName"
            className="block text-sm font-medium text-gray-600 mb-1"
          >
            confirmCreate UserName
          </label>
          <input
            type="text"
            id="confirmcreateUserName"
            value={confirmcreateUserName}
            onChange={(e) => setconfirmcreateUserName(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="mb-6">
          <label
            htmlFor="createPassWord"
            className="block text-sm font-medium text-gray-600 mb-1"
          >
            create Password
          </label>
          <input
            type="password"
            id="createPassWord"
            value={createPassWord}
            onChange={(e) => setcreatePassWord(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="mb-6">
          <label
            htmlFor="confirmcreatePassWord"
            className="block text-sm font-medium text-gray-600 mb-1"
          >
            confirmcreate Password
          </label>
          <input
            type="password"
            id="confirmcreatePassWord"
            value={confirmcreatePassWord}
            onChange={(e) => setconfirmcreatePassWord(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <button className="w-full bg-emerald-500 text-white py-2 rounded-lg hover:bg-emerald-600 transition">
          Submit
        </button>

        <p className="text-center mt-4 text-sm  text-gray-700 ">
          <Link
            href="/signInPage"
            className="text-black-500 hover:underline hover:text-emerald-500"
          >
            SignIn
          </Link>
        </p>
      </div>
    </form>
  );
};

export default SignUpPage;
