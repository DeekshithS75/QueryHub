"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getQuestionById, createAnswer, getAnswersByQuestion, vote, getVotesForTargets } from "@/services/questionService";
import { getUserById } from "@/services/dbService";
import useAuthStore from "@/store/authStore";
import MagicLayout from "@/components/MagicLayout";

export default function QuestionDetail() {
  const { id } = useParams();
  const [question, setQuestion] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [authorNames, setAuthorNames] = useState({});
  const [answerScores, setAnswerScores] = useState({});
  const [userLikes, setUserLikes] = useState({});
  const [content, setContent] = useState("");
  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const questionData = await getQuestionById(id);
        setQuestion(questionData);

        const answersData = await getAnswersByQuestion(id);
        setAnswers(answersData);

        // Fetch votes for answers
        const answerIds = answersData.map(a => a.$id);
        const votes = await getVotesForTargets(answerIds);
        const scores = {};
        const likes = {};
        answerIds.forEach(id => {
          scores[id] = 0;
          likes[id] = false;
        });
        votes.forEach(v => {
          if (v.type === "upvote") {
            scores[v.targetId] += 1;
            // Check if the current user liked it
            if (user && v.userId === user.$id) {
              likes[v.targetId] = true;
            }
          }
        });
        setAnswerScores(scores);
        setUserLikes(likes);

        // Fetch author names
        const userIdsToFetch = new Set();
        if (questionData.userId) userIdsToFetch.add(questionData.userId);
        answersData.forEach(a => userIdsToFetch.add(a.userId));

        const namesMap = {};
        for (const uid of userIdsToFetch) {
          const u = await getUserById(uid);
          namesMap[uid] = u?.name || uid;
        }
        setAuthorNames(namesMap);
      } catch (error) {
        console.error("Fetch error:", error);
      }
    };

    fetchData();
  }, [id]);

  const handleAddAnswer = async () => {
    try {
      if (!user) {
        alert("Login required to answer");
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
      setAuthorNames(prev => ({...prev, [user.$id]: user.name}));
    } catch (error) {
      alert(`Error posting answer: ${error.message}\n\nPlease check your Appwrite 'answers' collection and ensure it has the following attributes:\n- content (String)\n- questionId (String)\n- userId (String)`);
    }
  };

  const handleVote = async (targetId, type) => {
    try {
      if (!user) {
        alert("Login required to vote");
        return;
      }

      await vote({
        userId: user.$id,
        targetId,
        type,
      });

      // Refetch votes
      const answerIds = answers.map(a => a.$id);
      const updatedVotes = await getVotesForTargets(answerIds);
      const scores = {};
      const likes = {};
      answerIds.forEach(id => {
        scores[id] = 0;
        likes[id] = false;
      });
      updatedVotes.forEach(v => {
        if (v.type === "upvote") {
          scores[v.targetId] += 1;
          if (v.userId === user.$id) {
            likes[v.targetId] = true;
          }
        }
      });
      setAnswerScores(scores);
      setUserLikes(likes);
    } catch (error) {
      alert(`Error voting: ${error.message}\n\nPlease check your Appwrite 'votes' collection and ensure it has the following attributes:\n- userId (String)\n- targetId (String)\n- type (String)`);
    }
  };

  if (!question) {
    return (
      <MagicLayout>
        <div className="flex justify-center items-center h-screen text-xl text-gray-400">Loading...</div>
      </MagicLayout>
    );
  }

  return (
    <MagicLayout>
      <div className="max-w-4xl mx-auto mt-10 p-6">
        {/* Question Section */}
        <div className="p-8 rounded-2xl backdrop-blur-lg bg-white/5 border border-white/10 mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-linear-to-r from-pink-500 to-purple-500 text-transparent bg-clip-text">
            {question.title}
          </h1>
          <p className="text-gray-300 text-lg mb-6 leading-relaxed whitespace-pre-wrap">{question.description}</p>
          
          <div className="flex flex-wrap gap-2 mb-4">
            {question.tags?.map(tag => (
              <span key={tag} className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">
                {tag}
              </span>
            ))}
          </div>
          
          <div className="flex justify-between items-center text-sm text-gray-500 border-t border-gray-800 pt-4">
            <span>Posted by: {authorNames[question.userId] || question.userId}</span>
          </div>
        </div>

        {/* Answers Section */}
        <h2 className="text-2xl font-semibold mb-6 pl-2 border-l-4 border-pink-500">Answers ({answers.length})</h2>

        <div className="space-y-4 mb-10">
          {answers.length === 0 ? (
            <p className="text-gray-500 italic pl-2">No answers yet. Be the first to answer!</p>
          ) : (
            answers.map((a) => (
              <div key={a.$id} className="p-6 rounded-xl bg-black/40 border border-gray-800">
                <p className="text-gray-300 whitespace-pre-wrap mb-4">{a.content}</p>
                <div className="flex justify-between items-center text-xs text-gray-500">
                  <button 
                    onClick={() => handleVote(a.$id, "upvote")} 
                    className={`flex items-center gap-2 px-4 py-2 rounded-full border transition ${
                      userLikes[a.$id] 
                        ? 'border-red-500/30 bg-red-500/10 text-red-500 hover:bg-red-500/20' 
                        : 'border-white/10 bg-white/5 text-gray-400 hover:bg-white/10'
                    }`}
                  >
                    {userLikes[a.$id] ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-current" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    )}
                    <span className="font-semibold text-sm">
                      {answerScores[a.$id] || 0} {answerScores[a.$id] === 1 ? 'Like' : 'Likes'}
                    </span>
                  </button>
                  <div>
                    Answered by: {authorNames[a.userId] || a.userId}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Add Answer Section */}
        {user ? (
          <div className="p-6 rounded-2xl backdrop-blur-lg bg-white/5 border border-white/10">
            <h3 className="text-xl font-semibold mb-4 text-white">Your Answer</h3>
            <textarea
              placeholder="Write your answer here..."
              className="w-full mb-4 p-4 bg-black/40 border border-gray-700 rounded-lg focus:outline-none focus:border-pink-500 transition min-h-32 text-white"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
            <button 
              onClick={handleAddAnswer}
              className="px-8 py-3 rounded-lg bg-linear-to-r from-pink-500 to-purple-500 hover:scale-105 transition font-semibold"
            >
              Post Answer
            </button>
          </div>
        ) : (
          <div className="p-6 rounded-2xl bg-black/40 border border-gray-800 text-center">
            <p className="text-gray-400 mb-4">Please log in to post an answer.</p>
          </div>
        )}
      </div>
    </MagicLayout>
  );
}
