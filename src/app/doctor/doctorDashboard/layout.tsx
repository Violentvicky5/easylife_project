"use client";

import Link from "next/link";
import { ReactNode, useState } from "react";
import { doctorNavbarLinks, mockDoctor } from "./data";

interface DoctorDashboardLayoutProps {
  children: ReactNode;
}

export default function DoctorDashboardLayout({
  children,
}: DoctorDashboardLayoutProps) {
  const [availability, setAvailability] = useState("Available");

  const handleAvailabilityChange = (status: string) => {
    if (status !== availability) {
      const confirmChange = window.confirm(
        `Do you really want to mark yourself as ${status}?`
      );
      if (confirmChange) {
        setAvailability(status);
      }
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-white/70 to-white/30 p-6 flex flex-col min-h-screen backdrop-blur-md">
        <h2 className="text-2xl text-emerald-500 font-bold mb-8">
          Doctor Dashboard
        </h2>

        <nav className="flex flex-col gap-2">
          {doctorNavbarLinks.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              className="bg-white/90 text-gray-800 p-3 rounded-lg shadow hover:shadow-xl hover:bg-blue-100 transition flex items-center"
            >
              {link.title}
            </Link>
          ))}
        </nav>

        <div className="mt-auto">
          <p className="mt-6 text-sm text-gray-700">
            Logged in as <span className="font-semibold">{mockDoctor.name}</span>
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 bg-gray-50">
        {/* ✅ Doctor Availability Section */}
        <div className="mb-6 p-4 text-white rounded-lg shadow-md">
          <h2 className="text-lg font-semibold mb-3">Doctor Availability</h2>
          <div className="flex gap-4">
            <button
              onClick={() => handleAvailabilityChange("Available")}
              className={`px-4 py-2 rounded-lg shadow transition ${
                availability === "Available"
                  ? "bg-emerald-500"
                  : "bg-gray-300 text-gray-800"
              }`}
            >
              Available
            </button>
            <button
              onClick={() => handleAvailabilityChange("Unavailable")}
              className={`px-4 py-2 rounded-lg shadow transition ${
                availability === "Unavailable"
                  ? "bg-red-500"
                  : "bg-gray-300 text-gray-800"
              }`}
            >
              Unavailable
            </button>
          </div>
        </div>

        {/* Children (page content) */}
        {children}
      </main>
    </div>
  );
}
