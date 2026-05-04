"use client";

import { useState, useEffect } from "react";
import { signup, login, logout } from "@/services/authService";
import useAuthStore from "@/store/authStore";
import { createQuestion, getQuestions } from "@/services/questionService";

export default function TestPage() {
  const user = useAuthStore((state) => state.user);

  const [questions, setQuestions] = useState([]);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    try {
      const data = await getQuestions();
      setQuestions(data);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  const handleSignup = async () => {
    try {
      await signup({ email, password, name });
      console.log("Signup success");
    } catch (error) {
      console.error("Signup error:", error);
    }
  };

  const handleLogin = async () => {
    try {
      await login({ email, password });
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

  const handleCreateQuestion = async () => {
    try {
      if (!user) {
        console.log("Login first");
        return;
      }

      await createQuestion({
        title,
        description,
        userId: user.$id,
        tags: tags.split(",").map((t) => t.trim()),
      });

      console.log("Question created");

      fetchQuestions();
    } catch (error) {
      console.error("Question error:", error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>QueryHub Test Panel</h1>

      <h2>Auth</h2>

      <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <input
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <br />

      <button onClick={handleSignup}>Signup</button>
      <button onClick={handleLogin}>Login</button>
      <button onClick={handleLogout}>Logout</button>

      <h3>Current User:</h3>
      <pre>{user ? JSON.stringify(user, null, 2) : "Not logged in"}</pre>

      <hr />

      <h2>Create Question</h2>

      <input placeholder="Title" onChange={(e) => setTitle(e.target.value)} />
      <input
        placeholder="Description"
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        placeholder="Tags (comma separated)"
        onChange={(e) => setTags(e.target.value)}
      />

      <br />

      <button onClick={handleCreateQuestion}>Create Question</button>

      <hr />

      <h2>All Questions</h2>

      {questions.length === 0 && <p>No questions found</p>}

      {questions.map((q) => (
        <div
          key={q.$id}
          style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}
        >
          <h3>{q.title}</h3>
          <p>{q.description}</p>
          <p>Tags: {q.tags?.join(", ")}</p>
          <small>User: {q.userId}</small>
        </div>
      ))}
    </div>
  );
}
