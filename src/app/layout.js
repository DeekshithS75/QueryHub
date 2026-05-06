"use client";

import "./globals.css";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import AuthProvider from "@/components/AuthProvider";
import { usePathname } from "next/navigation";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export default function RootLayout({ children }) {
  const pathname = usePathname();
  const hideNavbar = pathname === "/";

  return (
    <html lang="en" className={inter.variable}>
      <head>
        <title>QueryHub — Developer Q&amp;A Platform</title>
        <meta
          name="description"
          content="Ask questions, share knowledge, and collaborate with developers worldwide on QueryHub."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="bg-[#0d0d0f] text-[#f1f1f3] overflow-x-hidden">
        <AuthProvider>
          {!hideNavbar && <Navbar />}
          <main>{children}</main>
        </AuthProvider>
      </body>
    </html>
  );
}
