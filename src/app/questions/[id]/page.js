"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getQuestionById } from "@/services/questionService";
import { createAnswer, getAnswersByQuestion } from "@/services/questionService";
import { vote } from "@/services/questionService";
export default function QuestionDetail() {
  const { id } = useParams();
  const [question, setQuestion] = useState(null);

  const [answers, setAnswers] = useState([]);
  const [content, setContent] = useState("");
  const user = useAuthStore((state) => state.user);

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
    const fetchData = async () => {
      try {
        const questionData = await getQuestionById(id);
        setQuestion(questionData);

        const answersData = await getAnswersByQuestion(id);
        setAnswers(answersData);
      } catch (error) {
        console.error(error);
      }
    };
  }, [id]);

  const handleAddAnswer = async () => {
    try {
      if (!user) {
        console.log("Login required");
        return;
      }

      await createAnswer({
        content,
        questionId: id,
        userId: user.$id,
      });

      setContent("");

      const updatedAnswers = await getAnswersByQuestion(id);
      setAnswers(updatedAnswers);
    } catch (error) {
      console.error("Answer error:", error);
    }
  };

  const handleVote = async (type) => {
    try {
      if (!user) {
        console.log("Login required");
        return;
      }

      const result = await vote({
        userId: user.$id,
        targetId: id,
        type,
      });

      console.log(result);
    } catch (error) {
      console.error("Vote error:", error);
    }
  };

  if (!question) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{question.title}</h1>
      <p>{question.description}</p>
      <p>Tags: {question.tags?.join(", ")}</p>
      <small>User: {question.userId}</small>
      <hr />

      <h2>Answers</h2>

      {answers.length === 0 && <p>No answers yet</p>}

      {answers.map((a) => (
        <div
          key={a.$id}
          style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}
        >
          <p>{a.content}</p>
          <small>User: {a.userId}</small>
        </div>
      ))}

      <hr />

      <h3>Add Answer</h3>

      <textarea
        placeholder="Write your answer..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <br />

      <button onClick={handleAddAnswer}>Submit Answer</button>
    </div>
  );
}
