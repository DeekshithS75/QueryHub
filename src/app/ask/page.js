"use client";

import { useState } from "react";
import { createQuestion } from "@/services/questionService";
import useAuthStore from "@/store/authStore";
import MagicLayout from "@/components/MagicLayout";

export default function AskPage() {
  const user = useAuthStore((s) => s.user);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async () => {
    if (!user) return;

    await createQuestion({
      title,
      description,
      userId: user.$id,
      tags: [],
    });
  };

  return (
    <MagicLayout>
      <div className="flex justify-center mt-20">
        <div className="w-150 p-8 rounded-2xl backdrop-blur-lg bg-white/5 border border-white/10">
          <h2 className="text-3xl mb-6 bg-linear-to-r from-pink-500 to-blue-500 text-transparent bg-clip-text">
            Ask a Question
          </h2>

          <input
            placeholder="Title"
            className="w-full mb-4 p-3 bg-black/40 border rounded"
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Description"
            className="w-full mb-4 p-3 bg-black/40 border rounded"
            onChange={(e) => setDescription(e.target.value)}
          />

          <button
            onClick={handleSubmit}
            className="px-6 py-3 bg-linear-to-r from-pink-500 to-purple-500 rounded"
          >
            Submit
          </button>
        </div>
      </div>
    </MagicLayout>
  );
}
