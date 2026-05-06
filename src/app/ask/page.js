"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createQuestion } from "@/services/questionService";
import useAuthStore from "@/store/authStore";
import MagicLayout from "@/components/MagicLayout";

export default function AskPage() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const isLoading = useAuthStore((s) => s.isLoading);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login");
    }
  }, [isLoading, user, router]);

  const handleSubmit = async () => {
    if (!user) return;

    try {
      // Split tags by comma and trim whitespace
      const tagsArray = tags.split(",").map(t => t.trim()).filter(t => t !== "");

      await createQuestion({
        title,
        description,
        userId: user.$id,
        tags: tagsArray,
      });
      
      router.push("/questions");
    } catch (error) {
      alert(`Error creating question: ${error.message}\n\nMake sure the 'tags' attribute (String Array) exists in your Appwrite 'questions' collection!`);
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
          <h2 className="text-3xl mb-6 font-bold bg-linear-to-r from-pink-500 to-blue-500 text-transparent bg-clip-text">
            Ask a Question
          </h2>

          <input
            placeholder="Title"
            className="w-full mb-4 p-3 bg-black/40 border border-gray-700 rounded focus:outline-none focus:border-pink-500 transition"
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            placeholder="Tags (comma separated, e.g. react, nextjs)"
            className="w-full mb-4 p-3 bg-black/40 border border-gray-700 rounded focus:outline-none focus:border-purple-500 transition"
            onChange={(e) => setTags(e.target.value)}
          />

          <textarea
            placeholder="Description"
            className="w-full mb-4 p-3 bg-black/40 border border-gray-700 rounded focus:outline-none focus:border-blue-500 transition min-h-32"
            onChange={(e) => setDescription(e.target.value)}
          />

          <button
            onClick={handleSubmit}
            className="w-full py-3 rounded-lg bg-linear-to-r from-pink-500 to-blue-500 hover:scale-105 transition font-semibold"
          >
            Submit
          </button>
        </div>
      </div>
    </MagicLayout>
  );
}
