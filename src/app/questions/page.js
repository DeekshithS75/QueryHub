"use client";

import { useEffect, useState } from "react";
import { getQuestions } from "@/services/questionService";
import Link from "next/link";
import MagicLayout from "@/components/MagicLayout";

export default function QuestionsPage() {
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    getQuestions().then(setQuestions);
  }, []);

  return (
    <MagicLayout>
      <div className="p-10">
        <h1 className="text-3xl mb-6 bg-linear-to-r from-pink-500 to-purple-500 text-transparent bg-clip-text">
          Questions
        </h1>

        {questions.map((q) => (
          <Link key={q.$id} href={`/questions/${q.$id}`}>
            <div className="p-5 mb-4 border border-white/10 rounded-xl hover:bg-white/5 transition">
              <h2>{q.title}</h2>
              <p className="text-gray-400">{q.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </MagicLayout>
  );
}
