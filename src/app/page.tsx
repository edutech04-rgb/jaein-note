"use client";

import { useState } from "react";
import SubjectSelector, { type Subject } from "@/components/SubjectSelector";
import ImageUploader from "@/components/ImageUploader";
import ProblemCountSelector from "@/components/ProblemCountSelector";
import ResultView from "@/components/ResultView";
import type { AnalyzeResult } from "@/types/analyze";

export default function Home() {
  const [subject, setSubject] = useState<Subject | null>(null);
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [count, setCount] = useState(5);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalyzeResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!image || !subject) return;
    setLoading(true);
    setResult(null);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("image", image);
      formData.append("subject", subject);
      formData.append("count", String(count));

      const res = await fetch("/api/analyze", { method: "POST", body: formData });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "문제 생성에 실패했습니다.");
      setResult(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  const canGenerate = !!image && !!subject && !loading;

  return (
    <div className="main-bg min-h-screen flex flex-col">
      {/* 헤더 */}
      <header className="sticky top-0 z-10" style={{ backgroundColor: "rgba(30,58,138,0.95)", backdropFilter: "blur(10px)", borderBottom: "1px solid rgba(255,255,255,0.15)" }}>
        <div className="max-w-2xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-white">재인이의 오답노트 ✏️</h1>
            <p className="text-xs text-blue-300 mt-0.5">AI 문제 분석 · 유사 문제 생성</p>
          </div>
          <div className="text-xs text-blue-200 bg-white/15 border border-white/25 px-3 py-1.5 rounded-full font-semibold">
            중학교 전용
          </div>
        </div>
      </header>

      {/* 바디 */}
      <div className="flex-1 max-w-2xl w-full mx-auto px-6 py-10 space-y-6">

        {/* 입력 카드 */}
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-6 border border-white/20 space-y-7">
          <SubjectSelector selected={subject} onSelect={setSubject} />

          <div>
            <p className="text-sm font-bold text-blue-100 mb-3 tracking-wide uppercase">문제 사진 업로드</p>
            <ImageUploader
              image={image}
              preview={preview}
              onImageChange={(f, p) => { setImage(f); setPreview(p); setResult(null); }}
              onImageRemove={() => { setImage(null); setPreview(null); setResult(null); }}
            />
          </div>

          <ProblemCountSelector count={count} onCountChange={setCount} />

          <button
            onClick={handleGenerate}
            disabled={!canGenerate}
            className={`w-full py-4 rounded-2xl font-bold text-base transition-all duration-200 ${
              canGenerate
                ? "bg-white text-blue-700 hover:bg-blue-50 shadow-xl hover:shadow-2xl active:scale-[0.99]"
                : "bg-white/20 text-white/40 cursor-not-allowed"
            }`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-3">
                <svg className="animate-spin h-5 w-5 text-blue-400" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                AI가 문제를 분석하고 있어요…
              </span>
            ) : (
              `문제 생성하기 (${count}개)`
            )}
          </button>

          {error && (
            <div className="bg-red-500/20 border border-red-400/40 rounded-2xl px-5 py-4 text-sm text-red-200">
              ⚠️ {error}
            </div>
          )}
        </div>

        {/* 결과 */}
        {result && !loading && (
          <>
            <ResultView result={result} subject={subject!} />
            <button
              onClick={() => { setResult(null); setImage(null); setPreview(null); }}
              className="w-full py-3 rounded-2xl border-2 border-white/30 text-white font-medium hover:bg-white/10 transition-colors text-sm"
            >
              새 문제 업로드하기
            </button>
          </>
        )}
      </div>
    </div>
  );
}
