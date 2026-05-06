"use client";

import { useEffect, useState } from "react";
import { getQuestions } from "@/services/questionService";
import Link from "next/link";

// ── Tag Badge ──────────────────────────────────────────
function TagBadge({ tag }) {
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
      {tag}
    </span>
  );
}

// ── Skeleton card ──────────────────────────────────────
function SkeletonCard() {
  return (
    <div className="p-5 border border-[#222228] rounded-xl bg-[#141418] animate-pulse">
      <div className="h-5 bg-[#222228] rounded w-3/4 mb-3"></div>
      <div className="h-3 bg-[#222228] rounded w-full mb-2"></div>
      <div className="h-3 bg-[#222228] rounded w-2/3 mb-4"></div>
      <div className="flex gap-2">
        <div className="h-5 w-14 bg-[#222228] rounded"></div>
        <div className="h-5 w-14 bg-[#222228] rounded"></div>
      </div>
    </div>
  );
}

export default function QuestionsPage() {
  const [questions, setQuestions] = useState([]);
  const [loading,   setLoading]   = useState(true);

  useEffect(() => {
    getQuestions()
      .then(setQuestions)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-[#0d0d0f]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">

        {/* ── Page header ── */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-[#f1f1f3]">Questions</h1>
            {!loading && (
              <p className="text-sm text-[#6b6b7b] mt-1">
                {questions.length} question{questions.length !== 1 ? "s" : ""} total
              </p>
            )}
          </div>
          <Link
            href="/ask"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-colors min-h-[44px]"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Ask a Question
          </Link>
        </div>

        {/* ── Divider ── */}
        <div className="border-t border-[#222228] mb-6"></div>

        {/* ── Loading skeletons ── */}
        {loading && (
          <div className="space-y-4">
            {[1, 2, 3, 4].map((n) => <SkeletonCard key={n} />)}
          </div>
        )}

        {/* ── Empty state ── */}
        {!loading && questions.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-14 h-14 rounded-full bg-[#1a1a21] border border-[#222228] flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#6b6b7b]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
              </svg>
            </div>
            <h3 className="text-[#f1f1f3] font-semibold mb-1">No questions yet</h3>
            <p className="text-[#6b6b7b] text-sm mb-6">Be the first to ask something!</p>
            <Link
              href="/ask"
              className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-colors"
            >
              Ask a Question
            </Link>
          </div>
        )}

        {/* ── Questions list ── */}
        {!loading && questions.length > 0 && (
          <div className="space-y-3">
            {questions.map((q) => (
              <Link key={q.$id} href={`/questions/${q.$id}`} className="block group">
                <article className="p-5 border border-[#222228] rounded-xl bg-[#141418] hover:border-[#3a3a44] hover:bg-[#16161c] transition-colors">
                  <h2 className="text-base font-semibold text-[#f1f1f3] group-hover:text-blue-400 transition-colors mb-2 leading-snug">
                    {q.title}
                  </h2>
                  {q.description && (
                    <p className="text-sm text-[#9494a4] line-clamp-2 mb-3 leading-relaxed">
                      {q.description}
                    </p>
                  )}
                  <div className="flex flex-wrap items-center gap-2">
                    {q.tags?.slice(0, 4).map((tag) => (
                      <TagBadge key={tag} tag={tag} />
                    ))}
                    {q.tags?.length > 4 && (
                      <span className="text-xs text-[#6b6b7b]">+{q.tags.length - 4} more</span>
                    )}
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
