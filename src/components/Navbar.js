"use client";

import Link from "next/link";
import useAuthStore from "@/store/authStore";
import { logout } from "@/services/authService";

export default function Navbar() {
  const user = useAuthStore((s) => s.user);

  const handleLogout = async () => {
    try {
      if (!user) return;
      await logout();
      window.location.href = "/";
    } catch (e) {
      console.error("Logout error:", e);
    }
  };

  return (
    <div className="flex justify-between items-center px-8 py-5 border-b border-gray-800 bg-black text-white">
      <Link href="/">
        <h1 className="text-lg font-semibold tracking-wide">QueryHub</h1>
      </Link>

      <div className="flex gap-6 items-center">
        <Link href="/questions">Questions</Link>
        <Link href="/ask">Ask</Link>

        {user ? (
          <>
            <Link href="/profile">Profile</Link>
            <button
              onClick={handleLogout}
              className="border px-4 py-1 rounded hover:border-white"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link href="/login">Login</Link>
            <Link href="/signup">
              <button className="bg-white text-black px-4 py-1 rounded">
                Register
              </button>
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
