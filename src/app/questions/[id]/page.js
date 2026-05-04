"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getQuestionById } from "@/services/questionService";

export default function QuestionDetail() {
  const { id } = useParams();
  const [question, setQuestion] = useState(null);

  useEffect(() => {
    const fetchQuestion = async () => {
      try {
        const data = await getQuestionById(id);
        setQuestion(data);
      } catch (error) {
        console.error("Fetch error:", error);
      }
    };

    fetchQuestion();
  }, [id]);

  if (!question) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{question.title}</h1>
      <p>{question.description}</p>
      <p>Tags: {question.tags?.join(", ")}</p>
      <small>User: {question.userId}</small>
    </div>
  );
}
