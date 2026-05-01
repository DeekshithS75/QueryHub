"use client";

import { useEffect } from "react";
import useAuthStore from "@/store/authStore";
import { account } from "@/lib/appwriteAuth";

export default function AuthProvider({ children }) {
  const setUser = useAuthStore((state) => state.setUser);
  const clearUser = useAuthStore((state) => state.clearUser);

  useEffect(() => {
    const checkUser = async () => {
      try {
        const user = await account.get();
        setUser(user);
      } catch (error) {
        clearUser();
      }
    };

    checkUser();
  }, []);

  return children;
}
