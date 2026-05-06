"use client";

import Link from "next/link";
import useAuthStore from "@/store/authStore";

export default function LandingPage() {
  const user = useAuthStore((s) => s.user);
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* BACKGROUND GLOW */}
      <div className="absolute -top-25 -left-25 w-100 h-100 bg-purple-600 opacity-30 blur-3xl rounded-full"></div>
      <div className="absolute -bottom-25 -right-25 w-100 h-100 bg-pink-600 opacity-30 blur-3xl rounded-full"></div>

      {/* NAVBAR */}
      <div className="flex justify-between items-center px-10 py-6 relative z-10">
        <h1 className="text-xl font-bold tracking-wide">QueryHub</h1>

        <div className="flex gap-4">
          <Link href="/login">
            <button className="border border-gray-600 px-4 py-2 rounded-lg hover:border-white transition">
              Login
            </button>
          </Link>

          <Link href="/signup">
            <button className="bg-linear-to-r from-pink-500 to-purple-500 px-4 py-2 rounded-lg hover:opacity-90 transition">
              Register
            </button>
          </Link>
        </div>
      </div>

      {/* HERO */}
      <div className="flex flex-col items-center justify-center text-center px-6 mt-20 relative z-10">
        {/* TITLE */}
        <h1 className="text-6xl md:text-7xl font-bold bg-linear-to-r from-pink-500 via-purple-500 to-blue-500 text-transparent bg-clip-text animate-pulse">
          QueryHub
        </h1>

        {/* SUBTEXT */}
        <p className="mt-6 text-lg text-gray-300 max-w-2xl">
          Ask questions, share knowledge, and collaborate with developers
          worldwide. Build real-world understanding and grow faster with
          community-driven learning.
        </p>

        {/* CTA */}
        <div className="mt-10 flex gap-6 flex-wrap justify-center">
          <Link href={user ? "/ask" : "/login"}>
            <button className="px-8 py-3 rounded-xl bg-white text-black font-semibold hover:scale-105 transition">
              Ask a Question
            </button>
          </Link>

          <Link href={user ? "/questions" : "/login"}>
            <button className="px-8 py-3 rounded-xl border border-gray-600 hover:border-white hover:scale-105 transition">
              Explore Questions
            </button>
          </Link>
        </div>
      </div>

      {/* FLOATING ELEMENTS (visual depth) */}
      <div className="absolute top-1/4 left-10 w-3 h-3 bg-pink-500 rounded-full animate-bounce"></div>
      <div className="absolute bottom-1/4 right-10 w-3 h-3 bg-purple-500 rounded-full animate-bounce delay-200"></div>
      <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-blue-400 rounded-full animate-ping"></div>
    </div>
  );
}
