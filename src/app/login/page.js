"use client";

import { useState } from "react";
import { login } from "@/services/authService";
import { useRouter } from "next/navigation";
import useAuthStore from "@/store/authStore";
import MagicLayout from "@/components/MagicLayout";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const setUser = useAuthStore((s) => s.setUser);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const user = await login({ email, password });
      setUser(user);
      router.push("/questions");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <MagicLayout>
      <div className="flex items-center justify-center h-screen">
        <div className="p-8 rounded-2xl backdrop-blur-lg bg-white/5 border border-white/10 w-87.5">
          <h2 className="text-3xl mb-6 font-bold bg-linear-to-r from-pink-500 to-purple-500 text-transparent bg-clip-text">
            Login
          </h2>

          <input
            placeholder="Email"
            className="w-full mb-4 p-3 bg-black/40 border border-gray-700 rounded focus:outline-none focus:border-pink-500 transition"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full mb-4 p-3 bg-black/40 border border-gray-700 rounded focus:outline-none focus:border-purple-500 transition"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            onClick={handleLogin}
            className="w-full py-3 rounded-lg bg-linear-to-r from-pink-500 to-purple-500 hover:scale-105 transition font-semibold"
          >
            Login
          </button>
          
          <div className="mt-4 text-center text-gray-400">
            New user?{" "}
            <Link href="/signup" className="text-pink-500 hover:text-pink-400 hover:underline transition">
              Register
            </Link>
          </div>
        </div>
      </div>
    </MagicLayout>
  );
}
