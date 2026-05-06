"use client";

import Link from "next/link";
import useAuthStore from "@/store/authStore";

const features = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
      </svg>
    ),
    title: "Ask & Answer",
    desc: "Post questions and get answers from experienced developers in the community.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 15.803 7.5 7.5 0 0015.803 15.803z" />
      </svg>
    ),
    title: "Discover",
    desc: "Browse thousands of questions across all topics in software development.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
      </svg>
    ),
    title: "Collaborate",
    desc: "Vote on helpful answers, build reputation, and grow with the community.",
  },
];

export default function LandingPage() {
  const user = useAuthStore((s) => s.user);

  return (
    <div className="min-h-screen bg-[#0d0d0f] text-[#f1f1f3] overflow-x-hidden">

      {/* ── Landing Navbar ───────────────────────────────── */}
      <header className="border-b border-[#222228]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
          <div className="flex items-center gap-2 font-semibold text-base tracking-tight">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-blue-600 text-white text-xs font-bold select-none">
              Q
            </span>
            QueryHub
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="px-3 py-1.5 rounded-md text-sm font-medium text-[#9494a4] hover:text-[#f1f1f3] hover:bg-[#1a1a21] transition-colors"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="px-4 py-1.5 rounded-md text-sm font-semibold bg-blue-600 text-white hover:bg-blue-500 transition-colors"
            >
              Sign up
            </Link>
          </div>
        </div>
      </header>

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-medium mb-6">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-400"></span>
          Developer Q&amp;A Platform
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-tight mb-6">
          Where developers{" "}
          <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
            learn together
          </span>
        </h1>

        <p className="text-[#9494a4] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-10">
          Ask questions, share knowledge, and collaborate with developers worldwide.
          Build real-world understanding and grow faster with community-driven learning.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <Link href={user ? "/ask" : "/signup"}>
            <button className="px-6 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-colors min-h-[44px]">
              Ask a Question
            </button>
          </Link>
          <Link href={user ? "/questions" : "/questions"}>
            <button className="px-6 py-2.5 rounded-lg border border-[#3a3a44] text-[#f1f1f3] hover:border-[#55556a] hover:bg-[#1a1a21] font-semibold text-sm transition-colors min-h-[44px]">
              Explore Questions
            </button>
          </Link>
        </div>
      </section>

      {/* ── Feature cards ────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="text-center text-[#6b6b7b] text-xs font-semibold uppercase tracking-widest mb-10">
          Everything you need
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {features.map(({ icon, title, desc }) => (
            <div
              key={title}
              className="p-6 rounded-xl border border-[#222228] bg-[#141418] hover:border-[#3a3a44] transition-colors"
            >
              <div className="w-9 h-9 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center mb-4">
                {icon}
              </div>
              <h3 className="font-semibold text-[#f1f1f3] mb-2">{title}</h3>
              <p className="text-[#6b6b7b] text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────── */}
      <footer className="border-t border-[#222228]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[#6b6b7b] text-sm">
          <span>© 2025 QueryHub. Built for developers.</span>
          <div className="flex gap-4">
            <Link href="/questions" className="hover:text-[#9494a4] transition-colors">Questions</Link>
            <Link href="/login"     className="hover:text-[#9494a4] transition-colors">Log in</Link>
            <Link href="/signup"    className="hover:text-[#9494a4] transition-colors">Sign up</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
