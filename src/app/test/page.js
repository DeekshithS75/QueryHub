"use client";

import { signup, login, logout } from "@/services/authService";
import useAuthStore from "@/store/authStore";

export default function TestPage() {
  const user = useAuthStore((state) => state.user);

  const handleSignup = async () => {
    try {
      await signup({
        email: `test${Date.now()}@gmail.com`,
        password: "12345678",
        name: "Test User",
      });
      console.log("Signup success");
    } catch (error) {
      console.error("Signup error:", error);
    }
  };

  const handleLogin = async () => {
    try {
      await login({
        email: "test@gmail.com",
        password: "12345678",
      });
      console.log("Login success");
    } catch (error) {
      console.error("Login error:", error);
    }
  };

  const handleLogout = async () => {
    try {
      if (!user) return;
      await logout();
      console.log("Logout success");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Auth Test</h1>

      <button onClick={handleSignup}>Signup</button>
      <button onClick={handleLogin}>Login</button>
      <button onClick={handleLogout}>Logout</button>

      <h2>User:</h2>
      <pre>{user ? JSON.stringify(user, null, 2) : "Not logged in"}</pre>
    </div>
  );
}
