"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createQuestion } from "@/services/questionService";
import useAuthStore from "@/store/authStore";

export default function AskPage() {
  const router   = useRouter();
  const user      = useAuthStore((s) => s.user);
  const isLoading = useAuthStore((s) => s.isLoading);

  const [title,       setTitle]       = useState("");
  const [description, setDescription] = useState("");
  const [tags,        setTags]        = useState("");
  const [error,       setError]       = useState("");
  const [submitting,  setSubmitting]  = useState(false);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login");
    }
  }, [isLoading, user, router]);

  const handleSubmit = async () => {
    if (!title.trim()) {
      setError("Please enter a title for your question.");
      return;
    }
    if (!description.trim()) {
      setError("Please describe your question.");
      return;
    }
    if (!user) return;

    try {
      setSubmitting(true);
      setError("");
      const tagsArray = tags.split(",").map((t) => t.trim()).filter((t) => t !== "");
      await createQuestion({ title, description, userId: user.$id, tags: tagsArray });
      router.push("/questions");
    } catch (err) {
      setError(err.message || "Failed to post question. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  // ── Loading / auth guard ──
  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0d0d0f] flex items-center justify-center">
        <div className="flex items-center gap-3 text-[#6b6b7b] text-sm">
          <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
          </svg>
          Loading…
        </div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#0d0d0f]">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">

        {/* ── Page heading ── */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#f1f1f3]">Ask a Question</h1>
          <p className="text-sm text-[#6b6b7b] mt-1">
            Be specific and imagine you&apos;re asking another developer directly.
          </p>
        </div>

        {/* ── Form card ── */}
        <div className="bg-[#141418] border border-[#222228] rounded-xl p-6 sm:p-8">

          {/* Error state */}
          {error && (
            <div className="mb-6 px-4 py-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
              {error}
            </div>
          )}

          {/* Title */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-[#9494a4] mb-1.5" htmlFor="title">
              Title <span className="text-red-400">*</span>
            </label>
            <input
              id="title"
              type="text"
              placeholder="e.g. How do I center a div in CSS?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg bg-[#0d0d0f] border border-[#222228] text-[#f1f1f3] text-sm placeholder-[#6b6b7b] focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-colors"
            />
            <p className="text-xs text-[#6b6b7b] mt-1.5">Be clear and concise. Aim for a complete sentence.</p>
          </div>

          {/* Tags */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-[#9494a4] mb-1.5" htmlFor="tags">
              Tags
            </label>
            <input
              id="tags"
              type="text"
              placeholder="e.g. react, nextjs, css"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg bg-[#0d0d0f] border border-[#222228] text-[#f1f1f3] text-sm placeholder-[#6b6b7b] focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-colors"
            />
            <p className="text-xs text-[#6b6b7b] mt-1.5">Separate tags with commas. Add up to 5 tags.</p>
          </div>

          {/* Description */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-[#9494a4] mb-1.5" htmlFor="description">
              Description <span className="text-red-400">*</span>
            </label>
            <textarea
              id="description"
              placeholder="Describe your question in detail. Include what you've tried, what's expected, and what's happening instead."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={6}
              className="w-full px-3 py-2.5 rounded-lg bg-[#0d0d0f] border border-[#222228] text-[#f1f1f3] text-sm placeholder-[#6b6b7b] focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-colors resize-y min-h-[140px]"
            />
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <button
              onClick={() => router.back()}
              className="w-full sm:w-auto px-5 py-2.5 rounded-lg border border-[#222228] text-[#9494a4] hover:text-[#f1f1f3] hover:border-[#3a3a44] text-sm font-medium transition-colors min-h-[44px]"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-sm transition-colors min-h-[44px]"
            >
              {submitting ? "Posting…" : "Post Question"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
