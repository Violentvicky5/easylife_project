"use client";
import Link from "next/link";
import { ReactNode } from "react";
import { mockUser, navbarLinks } from "./dashboardData";

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-white/70 to-white/30 p-6 flex flex-col min-h-screen backdrop-blur-md">
        <h2 className="text-2xl text-emerald-500 font-bold mb-8">Dashboard</h2>

        <nav className="flex flex-col gap-2">
          {navbarLinks.map((link) => (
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
            Logged in as <span className="font-semibold">{mockUser.name}</span>
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 bg-gray-50">{children}</main>
    </div>
  );
}
