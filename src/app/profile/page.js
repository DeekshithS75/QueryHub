"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import useAuthStore from "@/store/authStore";
import { logout } from "@/services/authService";
import MagicLayout from "@/components/MagicLayout";

export default function ProfilePage() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const isLoading = useAuthStore((s) => s.isLoading);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login");
    }
  }, [isLoading, user, router]);

  const handleLogout = async () => {
    try {
      await logout();
      window.location.href = "/";
    } catch (e) {
      console.error("Logout error:", e);
    }
  };

  if (isLoading) {
    return <div className="min-h-screen bg-black text-white flex justify-center items-center">Loading...</div>;
  }
  
  if (!user) return null;

  return (
    <MagicLayout>
      <div className="flex justify-center mt-20">
        <div className="w-150 p-8 rounded-2xl backdrop-blur-lg bg-white/5 border border-white/10">
          <h2 className="text-3xl mb-6 font-bold bg-linear-to-r from-purple-500 to-pink-500 text-transparent bg-clip-text">
            Profile
          </h2>

          <div className="mb-6 space-y-4">
            <div className="p-4 bg-black/40 border border-gray-700 rounded-lg">
              <p className="text-gray-400 text-sm">Name</p>
              <p className="text-lg font-semibold">{user.name}</p>
            </div>
            
            <div className="p-4 bg-black/40 border border-gray-700 rounded-lg">
              <p className="text-gray-400 text-sm">Email</p>
              <p className="text-lg font-semibold">{user.email}</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full py-3 rounded-lg border border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition font-semibold"
          >
            Logout
          </button>
        </div>
      </div>
    </MagicLayout>
  );
}
