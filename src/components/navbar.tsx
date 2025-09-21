import React from "react";
import Link from "next/link";

export const Navbar = () => {
  return (
    <nav className="flex justify-between items-center p-4 bg-gray-100">
      <Link href="/" className="text-blue-500 text-xl font-bold capitalize">
        easyLife
      </Link>

      <div className="flex gap-6">
        <Link href="/aboutPage">About</Link>
        <Link href="/contactpage">Contact</Link>
        <Link href="/signInPage">Sign In</Link>
      </div>
    </nav>
  );
};
