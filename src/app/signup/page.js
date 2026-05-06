"use client";

import { useState } from "react";
import { signup } from "@/services/authService";
import { useRouter } from "next/navigation";
import MagicLayout from "@/components/MagicLayout";

export default function SignupPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    try {
      await signup({ name, email, password });
      router.push("/login");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <MagicLayout>
      <div className="flex items-center justify-center h-screen">
        <div className="p-8 rounded-2xl backdrop-blur-lg bg-white/5 border border-white/10 w-87.5">
          <h2 className="text-3xl mb-6 font-bold bg-linear-to-r from-purple-500 to-pink-500 text-transparent bg-clip-text">
            Register
          </h2>

          <input
            placeholder="Name"
            className="w-full mb-4 p-3 bg-black/40 border border-gray-700 rounded focus:outline-none focus:border-purple-500 transition"
            onChange={(e) => setName(e.target.value)}
          />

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
            onClick={handleSignup}
            className="w-full py-3 rounded-lg bg-linear-to-r from-purple-500 to-pink-500 hover:scale-105 transition font-semibold"
          >
            Register
          </button>
        </div>
      </div>
    </MagicLayout>
  );
}
