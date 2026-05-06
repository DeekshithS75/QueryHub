"use client";

export default function MagicLayout({ children }) {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* GLOBAL GLOW */}
      <div className="absolute -top-25 -left-25 w-100 h-100 bg-purple-600 opacity-30 blur-3xl rounded-full"></div>
      <div className="absolute -bottom-25 -right-25 w-100 h-100 bg-pink-600 opacity-30 blur-3xl rounded-full"></div>

      <div className="relative z-10">{children}</div>
    </div>
  );
}
