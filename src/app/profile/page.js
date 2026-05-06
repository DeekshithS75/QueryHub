"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import useAuthStore from "@/store/authStore";
import { logout } from "@/services/authService";

function InitialsAvatar({ name }) {
  const initials = name
    ? name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase()
    : "?";
  return (
    <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-white text-xl font-bold select-none flex-shrink-0">
      {initials}
    </div>
  );
}

export default function ProfilePage() {
  const router    = useRouter();
  const user      = useAuthStore((s) => s.user);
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

  // ── Loading guard ──
  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0d0d0f] flex items-center justify-center">
        <div className="flex items-center gap-3 text-[#6b6b7b] text-sm">
          <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
          </svg>
          Loading…
        </div>
      </div>
    );
  }

  if (!user) return null;

  const joinDate = user.$createdAt
    ? new Date(user.$createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
    : null;

  return (
    <div className="min-h-screen bg-[#0d0d0f]">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">

        {/* ── Page heading ── */}
        <h1 className="text-2xl font-bold text-[#f1f1f3] mb-6">Profile</h1>

        {/* ── Identity card ── */}
        <div className="bg-[#141418] border border-[#222228] rounded-xl p-6 mb-4">
          <div className="flex items-center gap-5 mb-6">
            <InitialsAvatar name={user.name} />
            <div className="min-w-0">
              <h2 className="text-lg font-semibold text-[#f1f1f3] truncate">{user.name}</h2>
              <p className="text-sm text-[#6b6b7b] truncate">{user.email}</p>
              {joinDate && (
                <p className="text-xs text-[#6b6b7b] mt-1">Joined {joinDate}</p>
              )}
            </div>
          </div>

          {/* Info grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="px-4 py-3 bg-[#0d0d0f] border border-[#222228] rounded-lg">
              <p className="text-xs text-[#6b6b7b] font-medium uppercase tracking-wide mb-1">Name</p>
              <p className="text-sm text-[#f1f1f3] font-medium">{user.name}</p>
            </div>
            <div className="px-4 py-3 bg-[#0d0d0f] border border-[#222228] rounded-lg">
              <p className="text-xs text-[#6b6b7b] font-medium uppercase tracking-wide mb-1">Email</p>
              <p className="text-sm text-[#f1f1f3] font-medium truncate">{user.email}</p>
            </div>
            {joinDate && (
              <div className="px-4 py-3 bg-[#0d0d0f] border border-[#222228] rounded-lg sm:col-span-2">
                <p className="text-xs text-[#6b6b7b] font-medium uppercase tracking-wide mb-1">Member since</p>
                <p className="text-sm text-[#f1f1f3] font-medium">{joinDate}</p>
              </div>
            )}
          </div>
        </div>

        {/* ── Danger zone ── */}
        <div className="bg-[#141418] border border-[#222228] rounded-xl p-6">
          <h3 className="text-sm font-semibold text-[#f1f1f3] mb-1">Account</h3>
          <p className="text-xs text-[#6b6b7b] mb-4">Sign out of your QueryHub account on this device.</p>
          <button
            onClick={handleLogout}
            className="px-5 py-2.5 rounded-lg border border-red-500/40 text-red-400 hover:bg-red-500/10 hover:border-red-500/60 text-sm font-semibold transition-colors min-h-[44px]"
          >
            Sign out
          </button>
        </div>
      </div>
    </div>
  );
}
