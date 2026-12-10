"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, XCircle, RotateCcw, Award } from "lucide-react";
import { useCourse } from "./CourseContext";

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export function Quiz({
  id,
  title = "Kuis Pemahaman",
  questions,
}: {
  id: string;
  title?: string;
  questions: QuizQuestion[];
}) {
  const { state, saveQuizScore } = useCourse();
  const saved = state.quizScores[id];
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === questions.length;
  const score = questions.reduce(
    (acc, q, idx) => acc + (answers[idx] === q.correctIndex ? 1 : 0),
    0
  );
  const pct = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;

  const handleSubmit = () => {
    setSubmitted(true);
    saveQuizScore(id, score, questions.length);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <section
      aria-label={title}
      className="my-8 rounded-3xl border-2 border-[#1A2744]/15 bg-white p-5 sm:p-7 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <span className="inline-flex rounded-full bg-[#FFF5D6] px-3 py-0.5 text-xs font-bold text-[#8A5F00] mb-1">
            CEK PEMAHAMAN
          </span>
          <h3 className="font-display text-xl font-bold text-[#1A2744] mt-0! mb-0!">
            {title}
          </h3>
        </div>
        {saved && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D5F1E8] px-3.5 py-1 text-xs font-bold tabular-nums text-[#0E7C64]">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            Skor tersimpan: {saved.score}/{saved.total}
          </span>
        )}
      </div>

      <div className="space-y-6">
        {questions.map((q, qIdx) => {
          const picked = answers[qIdx];
          const isCorrect = picked === q.correctIndex;
          return (
            <fieldset
              key={qIdx}
              className="rounded-2xl border border-[#E7E4DA] bg-[#F8F7F3]/60 p-4 sm:p-5"
            >
              <legend className="font-display text-base font-bold text-[#1A2744] mb-3 leading-snug">
                {qIdx + 1}. {q.question}
              </legend>

              <div className="space-y-2">
                {q.options.map((opt, oIdx) => {
                  const chosen = picked === oIdx;
                  const right = oIdx === q.correctIndex;
                  let btnStyle =
                    "border-[#E7E4DA] bg-white hover:border-[#4E9FE5] text-[#1A2744]";
                  if (submitted) {
                    if (right) {
                      btnStyle =
                        "border-[#12977A] bg-[#D5F1E8] text-[#0D1629] font-semibold";
                    } else if (chosen && !right) {
                      btnStyle =
                        "border-[#E5544B] bg-[#FDECEC] text-[#9E2222]";
                    } else {
                      btnStyle = "border-[#E7E4DA] bg-white/60 text-[#4A546B]";
                    }
                  } else if (chosen) {
                    btnStyle =
                      "border-[#1A2744] bg-[#1A2744] text-white font-semibold";
                  }

                  return (
                    <button
                      key={oIdx}
                      type="button"
                      disabled={submitted}
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))
                      }
                      className={`flex w-full items-center justify-between gap-3 rounded-xl border-2 px-4 py-3 text-left text-sm transition-all ${btnStyle}`}
                    >
                      <span>{opt}</span>
                      {submitted && right && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0E7C64]" />
                      )}
                      {submitted && chosen && !right && (
                        <XCircle className="h-4 w-4 shrink-0 text-[#B82B2B]" />
                      )}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div
                  className={`mt-3.5 rounded-xl p-3.5 text-sm leading-relaxed ${
                    isCorrect
                      ? "bg-[#D5F1E8]/70 text-[#0D1629]"
                      : "bg-[#FFF5D6] text-[#1A2744]"
                  }`}
                >
                  <strong className="font-semibold">
                    {isCorrect ? "Tepat sekali! " : "Pembahasan: "}
                  </strong>
                  {q.explanation}
                </div>
              )}
            </fieldset>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        {!submitted ? (
          <button
            type="button"
            disabled={!allAnswered}
            onClick={handleSubmit}
            className="rounded-full bg-[#12977A] px-6 py-3 font-display text-sm font-bold text-white shadow-sm hover:bg-[#0E7C64] disabled:cursor-not-allowed disabled:opacity-45 transition-colors"
          >
            Periksa Jawaban ({answeredCount}/{questions.length})
          </button>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-4 w-full rounded-2xl bg-[#1A2744] p-4 text-white">
            <div>
              <div className="font-display text-lg font-bold tabular-nums">
                Skor Bunda/Ayah: {score} dari {questions.length} ({pct}%)
              </div>
              <p className="text-xs text-[#D5F1E8] mb-0!">
                {pct >= 75
                  ? "Mantap! Pemahaman materi inti sudah sangat baik."
                  : "Nggak apa-apa, Bunda/Ayah! Baca kembali pembahasannya lalu coba lagi ya."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {id === "posttest-gtm" && pct >= 75 && (
                <Link
                  href="/sertifikat"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F5C842] px-4 py-2 font-display text-xs font-bold text-[#0D1629] no-underline! hover:bg-[#FCBF10]"
                >
                  <Award className="h-4 w-4" />
                  Buka Sertifikat
                </Link>
              )}
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-2 font-display text-xs font-bold text-white hover:bg-white/25"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Ulangi Kuis
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
