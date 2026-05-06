"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import useAuthStore from "@/store/authStore";
import { logout } from "@/services/authService";

const navLinks = [
  { href: "/questions", label: "Questions" },
  { href: "/ask",       label: "Ask" },
];

export default function Navbar() {
  const user        = useAuthStore((s) => s.user);
  const pathname    = usePathname();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    try {
      if (!user) return;
      await logout();
      window.location.href = "/";
    } catch (e) {
      console.error("Logout error:", e);
    }
  };

  const isActive = (href) => pathname === href;

  return (
    <header className="sticky top-0 z-50 bg-[#0d0d0f] border-b border-[#222228]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">

          {/* ── Logo ── */}
          <Link
            href="/"
            className="flex items-center gap-2 text-[#f1f1f3] font-semibold text-base tracking-tight hover:text-blue-400 transition-colors"
          >
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-blue-600 text-white text-xs font-bold select-none">
              Q
            </span>
            QueryHub
          </Link>

          {/* ── Desktop nav ── */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  isActive(href)
                    ? "text-blue-400 bg-blue-500/10"
                    : "text-[#9494a4] hover:text-[#f1f1f3] hover:bg-[#1a1a21]"
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* ── Desktop auth ── */}
          <div className="hidden md:flex items-center gap-2">
            {user ? (
              <>
                <Link
                  href="/profile"
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    isActive("/profile")
                      ? "text-blue-400 bg-blue-500/10"
                      : "text-[#9494a4] hover:text-[#f1f1f3] hover:bg-[#1a1a21]"
                  }`}
                >
                  Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="px-3 py-1.5 rounded-md text-sm font-medium text-[#9494a4] border border-[#222228] hover:border-red-500/50 hover:text-red-400 transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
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
              </>
            )}
          </div>

          {/* ── Mobile hamburger ── */}
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            className="md:hidden p-2 rounded-md text-[#9494a4] hover:text-[#f1f1f3] hover:bg-[#1a1a21] transition-colors"
          >
            {open ? (
              /* X icon */
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              /* Hamburger icon */
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* ── Mobile drawer ── */}
      {open && (
        <div className="md:hidden border-t border-[#222228] bg-[#0d0d0f]">
          <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-1">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={`px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                  isActive(href)
                    ? "text-blue-400 bg-blue-500/10"
                    : "text-[#9494a4] hover:text-[#f1f1f3] hover:bg-[#1a1a21]"
                }`}
              >
                {label}
              </Link>
            ))}

            <div className="border-t border-[#222228] my-2" />

            {user ? (
              <>
                <Link
                  href="/profile"
                  onClick={() => setOpen(false)}
                  className={`px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    isActive("/profile")
                      ? "text-blue-400 bg-blue-500/10"
                      : "text-[#9494a4] hover:text-[#f1f1f3] hover:bg-[#1a1a21]"
                  }`}
                >
                  Profile
                </Link>
                <button
                  onClick={() => { setOpen(false); handleLogout(); }}
                  className="text-left px-3 py-2.5 rounded-md text-sm font-medium text-red-400 hover:bg-red-500/10 transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="px-3 py-2.5 rounded-md text-sm font-medium text-[#9494a4] hover:text-[#f1f1f3] hover:bg-[#1a1a21] transition-colors"
                >
                  Log in
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setOpen(false)}
                  className="px-3 py-2.5 rounded-md text-sm font-semibold text-blue-400 hover:bg-blue-500/10 transition-colors"
                >
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
