"use client";

import { useState } from "react";
import type { AnalyzeResult } from "@/types/analyze";

interface Props {
  result: AnalyzeResult;
  subject: string;
}

export default function ResultView({ result, subject }: Props) {
  const [showAnswers, setShowAnswers] = useState<Record<number, boolean>>({});
  const [blankAnswers, setBlankAnswers] = useState<Record<number, boolean>>({});
  const [userInputs, setUserInputs] = useState<Record<number, string>>({});

  const toggleAnswer = (idx: number) =>
    setShowAnswers((prev) => ({ ...prev, [idx]: !prev[idx] }));

  const toggleBlankAnswer = (idx: number) =>
    setBlankAnswers((prev) => ({ ...prev, [idx]: !prev[idx] }));

  return (
    <div className="space-y-6">
      {/* 개념 분석 */}
      <section className="bg-white rounded-2xl p-6 card-shadow">
        <h2 className="text-lg font-bold text-blue-800 mb-1 flex items-center gap-2">
          <span>🧠</span> 문제 분석 — {subject}
        </h2>
        <p className="text-blue-500 text-sm font-medium mb-4">{result.topic}</p>
        <div className="space-y-2">
          {result.concepts.map((c, i) => (
            <div key={i} className="flex gap-2 items-start">
              <span className="mt-0.5 text-blue-400 font-bold text-base">•</span>
              <p className="text-gray-700 text-sm leading-relaxed">{c}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 유사 문제 */}
      <section>
        <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <span>📝</span> 유사 문제 ({result.problems.length}개)
        </h2>
        <div className="space-y-4">
          {result.problems.map((p, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 card-shadow">
              <p className="font-semibold text-gray-800 mb-1 leading-relaxed">
                <span className="text-blue-600 font-bold mr-2">Q{i + 1}.</span>
                {p.question}
              </p>
              {p.options && (
                <ol className="mt-3 space-y-1 pl-2">
                  {p.options.map((opt, oi) => (
                    <li key={oi} className="text-sm text-gray-600 flex gap-2">
                      <span className="text-blue-400 font-semibold">({oi + 1})</span>
                      {opt}
                    </li>
                  ))}
                </ol>
              )}
              <button
                onClick={() => toggleAnswer(i)}
                className="mt-4 text-xs text-blue-600 font-semibold border-2 border-blue-200 rounded-full px-4 py-1.5 hover:bg-blue-50 transition-colors"
              >
                {showAnswers[i] ? "정답 숨기기" : "정답 보기"}
              </button>
              {showAnswers[i] && (
                <div className="mt-2 bg-blue-50 border border-blue-100 rounded-xl px-4 py-3">
                  <p className="text-sm text-blue-800">
                    <span className="font-bold">정답: </span>{p.answer}
                  </p>
                  {p.explanation && (
                    <p className="text-xs text-blue-600 mt-1 leading-relaxed">{p.explanation}</p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 빈칸 채우기 */}
      {result.fillInBlanks && result.fillInBlanks.length > 0 && (
        <section>
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <span>✏️</span> 핵심 개념 빈칸 채우기 ({result.fillInBlanks.length}개)
          </h2>
          <div className="space-y-3">
            {result.fillInBlanks.map((item, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 card-shadow">
                <p className="text-sm text-gray-800 leading-relaxed mb-3">
                  <span className="font-bold text-blue-500 mr-2">{i + 1}.</span>
                  {item.sentence}
                </p>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="답을 입력하세요"
                    value={userInputs[i] ?? ""}
                    onChange={(e) => setUserInputs((prev) => ({ ...prev, [i]: e.target.value }))}
                    className="border-2 border-blue-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-blue-500 w-44 text-gray-800"
                  />
                  <button
                    onClick={() => toggleBlankAnswer(i)}
                    className="text-xs text-blue-600 font-semibold border-2 border-blue-200 rounded-full px-3 py-1.5 hover:bg-blue-50 transition-colors"
                  >
                    {blankAnswers[i] ? "숨기기" : "정답"}
                  </button>
                </div>
                {blankAnswers[i] && (
                  <p className="mt-2 text-sm text-blue-700 bg-blue-50 border border-blue-100 rounded-lg px-3 py-2">
                    <span className="font-bold">정답: </span>{item.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
