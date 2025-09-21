"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const images: string[] = [
  "/images/img1.jpg",
  "/images/img2.jpg",
  "/images/img3.jpg",
  "/images/img4.jpg",
  "/images/img5.jpg",
  "/images/img6.jpg",
  "/images/img7.jpg",
  "/images/img8.jpg",
];

export default function Home() {
  const [current, setCurrent] = useState<number>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="w-full">
      <div className="w-full relative h-[400px] object-cover">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Hospital slideshow ${index + 1}`}
            className={`absolute inset-0 w-full mt-1 h-full object-cover transition-opacity  ${
              index === current ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      <div className="max-w-5xl mx-auto px-4 text-center mt-8">
        <Link
          href="/signUpPage"
          className="inline-block px-6 py-3 bg-emerald-600 text-white text-lg font-semibold rounded-xl shadow hover:bg-emerald-700 transition"
        >
          Get Started →
        </Link>

        <p className="mt-6 mb-5 text-2xl font-medium text-gray-700">
          Make everything simple with{" "}
          <span className="text-blue-500 text-xl font-bold capitalize ">
            easyLife
          </span>
        </p>
      </div>
    </main>
  );
}
