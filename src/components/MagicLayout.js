"use client";

// MagicLayout — clean page wrapper (no glow blobs)
export default function MagicLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#0d0d0f] text-[#f1f1f3]">
      {children}
    </div>
  );
}
