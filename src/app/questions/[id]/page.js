"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
  getQuestionById,
  createAnswer,
  getAnswersByQuestion,
  vote,
  getVotesForTargets,
} from "@/services/questionService";
import { getUserById } from "@/services/dbService";
import useAuthStore from "@/store/authStore";
import Link from "next/link";

// ── Tag badge ──────────────────────────────────────────
function TagBadge({ tag }) {
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
      {tag}
    </span>
  );
}

// ── Vote section ───────────────────────────────────────
function VoteSection({ score, userVote, onVote, mobile }) {
  const containerClass = mobile 
    ? "flex flex-row items-center gap-1 bg-[#0d0d0f] border border-[#222228] rounded-lg p-0.5" 
    : "flex flex-col items-center gap-2";

  return (
    <div className={containerClass}>
      <button
        onClick={() => onVote("upvote")}
        className={`p-1.5 rounded-md transition-colors ${
          userVote === "upvote" 
            ? "text-blue-500 bg-blue-500/10" 
            : "text-[#6b6b7b] hover:text-[#f1f1f3] hover:bg-[#1a1a21]"
        }`}
        aria-label="Upvote"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill={userVote === "upvote" ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={userVote === "upvote" ? 1.5 : 2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
        </svg>
      </button>

      <span className={`text-sm font-semibold text-center ${mobile ? "px-2" : "w-full"} ${
        userVote === "upvote" ? "text-blue-500" : userVote === "downvote" ? "text-red-500" : "text-[#f1f1f3]"
      }`}>
        {score}
      </span>

      <button
        onClick={() => onVote("downvote")}
        className={`p-1.5 rounded-md transition-colors ${
          userVote === "downvote" 
            ? "text-red-500 bg-red-500/10" 
            : "text-[#6b6b7b] hover:text-[#f1f1f3] hover:bg-[#1a1a21]"
        }`}
        aria-label="Downvote"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill={userVote === "downvote" ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={userVote === "downvote" ? 1.5 : 2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
    </div>
  );
}

// ── Loading skeleton ───────────────────────────────────
function PageSkeleton() {
  return (
    <div className="min-h-screen bg-[#0d0d0f]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 animate-pulse">
        <div className="h-7 bg-[#222228] rounded w-3/4 mb-4"></div>
        <div className="h-4 bg-[#222228] rounded w-full mb-2"></div>
        <div className="h-4 bg-[#222228] rounded w-5/6 mb-2"></div>
        <div className="h-4 bg-[#222228] rounded w-2/3 mb-8"></div>
        <div className="h-5 bg-[#222228] rounded w-32 mb-6"></div>
        <div className="space-y-4">
          {[1, 2].map((n) => (
            <div key={n} className="h-28 bg-[#141418] border border-[#222228] rounded-xl"></div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function QuestionDetail() {
  const { id } = useParams();
  const [question,     setQuestion]     = useState(null);
  const [answers,      setAnswers]      = useState([]);
  const [authorNames,  setAuthorNames]  = useState({});
  const [answerScores, setAnswerScores] = useState({});
  const [userVotes,    setUserVotes]    = useState({});
  const [content,      setContent]      = useState("");
  const [posting,      setPosting]      = useState(false);
  const [postError,    setPostError]    = useState("");
  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const questionData = await getQuestionById(id);
        setQuestion(questionData);

        const answersData = await getAnswersByQuestion(id);
        setAnswers(answersData);

        // Fetch votes for answers
        const answerIds = answersData.map((a) => a.$id);
        const votes = await getVotesForTargets(answerIds);
        const scores = {};
        const userVotesMap  = {};
        answerIds.forEach((aid) => { scores[aid] = 0; userVotesMap[aid] = null; });
        votes.forEach((v) => {
          if (v.type === "upvote") scores[v.targetId] += 1;
          if (v.type === "downvote") scores[v.targetId] -= 1;
          if (user && v.userId === user.$id) userVotesMap[v.targetId] = v.type;
        });
        setAnswerScores(scores);
        setUserVotes(userVotesMap);

        // Fetch author names
        const userIdsToFetch = new Set();
        if (questionData.userId) userIdsToFetch.add(questionData.userId);
        answersData.forEach((a) => userIdsToFetch.add(a.userId));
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
    if (!user) { setPostError("You must be logged in to answer."); return; }
    if (!content.trim()) { setPostError("Answer cannot be empty."); return; }
    try {
      setPosting(true);
      setPostError("");
      await createAnswer({ content, questionId: id, userId: user.$id });
      setContent("");
      const updatedAnswers = await getAnswersByQuestion(id);
      setAnswers(updatedAnswers);
      setAuthorNames((prev) => ({ ...prev, [user.$id]: user.name }));
    } catch (error) {
      setPostError(error.message || "Failed to post answer.");
    } finally {
      setPosting(false);
    }
  };

  const handleVote = async (targetId, type) => {
    if (!user) { alert("Login required to vote"); return; }
    try {
      await vote({ userId: user.$id, targetId, type });
      const answerIds = answers.map((a) => a.$id);
      const updatedVotes = await getVotesForTargets(answerIds);
      const scores = {};
      const userVotesMap  = {};
      answerIds.forEach((aid) => { scores[aid] = 0; userVotesMap[aid] = null; });
      updatedVotes.forEach((v) => {
        if (v.type === "upvote") scores[v.targetId] += 1;
        if (v.type === "downvote") scores[v.targetId] -= 1;
        if (v.userId === user.$id) userVotesMap[v.targetId] = v.type;
      });
      setAnswerScores(scores);
      setUserVotes(userVotesMap);
    } catch (error) {
      alert(`Error voting: ${error.message}`);
    }
  };

  if (!question) return <PageSkeleton />;

  return (
    <div className="min-h-screen bg-[#0d0d0f]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">

        {/* ── Breadcrumb ── */}
        <nav className="mb-6 text-sm text-[#6b6b7b]">
          <Link href="/questions" className="hover:text-blue-400 transition-colors">
            Questions
          </Link>
          <span className="mx-2">/</span>
          <span className="text-[#9494a4] truncate">{question.title?.slice(0, 40)}{question.title?.length > 40 ? "…" : ""}</span>
        </nav>

        {/* ── Question card ── */}
        <article className="bg-[#141418] border border-[#222228] rounded-xl p-6 mb-8">
          <h1 className="text-xl sm:text-2xl font-bold text-[#f1f1f3] leading-snug mb-4">
            {question.title}
          </h1>
          <p className="text-[#9494a4] text-sm leading-relaxed whitespace-pre-wrap mb-5">
            {question.description}
          </p>
          {question.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-5">
              {question.tags.map((tag) => <TagBadge key={tag} tag={tag} />)}
            </div>
          )}
          <div className="border-t border-[#222228] pt-4 text-xs text-[#6b6b7b]">
            Asked by{" "}
            <span className="text-[#9494a4] font-medium">
              {authorNames[question.userId] || "Anonymous"}
            </span>
          </div>
        </article>

        {/* ── Answers heading ── */}
        <div className="flex items-center gap-3 mb-5">
          <h2 className="text-base font-semibold text-[#f1f1f3]">
            {answers.length} {answers.length === 1 ? "Answer" : "Answers"}
          </h2>
          <div className="flex-1 border-t border-[#222228]"></div>
        </div>

        {/* ── Answers list ── */}
        {answers.length === 0 ? (
          <div className="py-10 text-center text-sm text-[#6b6b7b] bg-[#141418] border border-[#222228] rounded-xl mb-8">
            No answers yet. Be the first to answer!
          </div>
        ) : (
          <div className="space-y-3 mb-8">
            {answers.map((a) => (
              <div
                key={a.$id}
                className="bg-[#141418] border border-[#222228] rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row gap-4 sm:gap-5"
              >
                {/* Vote section desktop (hidden on mobile) */}
                <div className="hidden sm:block flex-shrink-0">
                  <VoteSection
                    score={answerScores[a.$id] || 0}
                    userVote={userVotes[a.$id]}
                    onVote={(type) => handleVote(a.$id, type)}
                    mobile={false}
                  />
                </div>

                <div className="flex-1 min-w-0 flex flex-col">
                  <p className="text-sm text-[#9494a4] leading-relaxed whitespace-pre-wrap mb-4 flex-1">
                    {a.content}
                  </p>
                  
                  <div className="flex flex-wrap items-center justify-between gap-3 mt-auto">
                    {/* Vote section mobile (hidden on desktop) */}
                    <div className="sm:hidden">
                      <VoteSection
                        score={answerScores[a.$id] || 0}
                        userVote={userVotes[a.$id]}
                        onVote={(type) => handleVote(a.$id, type)}
                        mobile={true}
                      />
                    </div>
                    
                    <span className="text-xs text-[#6b6b7b] ml-auto">
                      Answered by{" "}
                      <span className="text-[#9494a4] font-medium">
                        {authorNames[a.userId] || "Anonymous"}
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── Post answer ── */}
        {user ? (
          <div className="bg-[#141418] border border-[#222228] rounded-xl p-6">
            <h3 className="text-base font-semibold text-[#f1f1f3] mb-4">Your Answer</h3>

            {postError && (
              <div className="mb-4 px-4 py-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                {postError}
              </div>
            )}

            <textarea
              placeholder="Write a clear and helpful answer…"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={5}
              className="w-full px-3 py-2.5 rounded-lg bg-[#0d0d0f] border border-[#222228] text-[#f1f1f3] text-sm placeholder-[#6b6b7b] focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-colors resize-y min-h-[120px] mb-4"
            />

            <button
              onClick={handleAddAnswer}
              disabled={posting}
              className="px-6 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-sm transition-colors min-h-[44px]"
            >
              {posting ? "Posting…" : "Post Answer"}
            </button>
          </div>
        ) : (
          <div className="bg-[#141418] border border-[#222228] rounded-xl p-6 text-center">
            <p className="text-sm text-[#9494a4] mb-4">
              You must be signed in to post an answer.
            </p>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-colors"
            >
              Sign in to Answer
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
