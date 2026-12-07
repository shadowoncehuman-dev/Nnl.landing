"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { ArrowRight, Check, RotateCcw, X } from "lucide-react";

import { cn } from "@/lib/utils";

const questions = [
  {
    subject: "Pharmacology",
    question:
      "A patient receiving digoxin has an apical heart rate of 48 beats per minute. What should the nurse do first?",
    options: [
      "Administer the dose as prescribed",
      "Hold the dose and notify the prescriber",
      "Give half the prescribed dose",
      "Recheck the rate after 15 minutes and administer",
    ],
    correct: 1,
    explanation:
      "Digoxin slows conduction through the AV node. A heart rate below 60 beats per minute is a reason to withhold the dose and notify the prescriber, because continued dosing can worsen bradycardia and toxicity.",
  },
  {
    subject: "Fundamentals",
    question:
      "Before administering intravenous potassium chloride, which assessment is most important?",
    options: [
      "Deep tendon reflexes",
      "Adequate urine output",
      "Skin turgor at the IV site",
      "Latest haemoglobin value",
    ],
    correct: 1,
    explanation:
      "Potassium is excreted by the kidneys. Confirming adequate urine output before giving IV potassium reduces the risk of hyperkalaemia. IV potassium must also be diluted and given at a controlled rate — never as a bolus.",
  },
  {
    subject: "Medical-Surgical",
    question:
      "A patient with COPD has an SpO₂ of 88%. Which action is most appropriate?",
    options: [
      "Apply high-flow oxygen to reach 100%",
      "Withhold oxygen until the doctor reviews",
      "Start prescribed low-flow oxygen and target 88–92%",
      "Encourage deep breathing only",
    ],
    correct: 2,
    explanation:
      "In COPD, a target saturation of 88–92% is used because uncontrolled high-flow oxygen can worsen carbon dioxide retention. Low-flow oxygen with monitoring is the safer first step.",
  },
];

export function MockTest() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState<number[]>([]);
  const reduce = useReducedMotion();

  const question = questions[index];
  const isAnswered = selected !== null;
  const isCorrect = selected === question.correct;
  const complete = answered.length === questions.length;

  function choose(option: number) {
    if (isAnswered) return;
    setSelected(option);
    setAnswered((previous) => {
      const next = [...previous];
      next[index] = option;
      return next;
    });
  }

  function next() {
    if (index < questions.length - 1) {
      setIndex(index + 1);
      setSelected(answered[index + 1] ?? null);
    }
  }

  function restart() {
    setIndex(0);
    setSelected(null);
    setAnswered([]);
  }

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -inset-3 rounded-[26px] border border-paper/10"
      />
      <div className="relative overflow-hidden rounded-[20px] border border-paper/15 bg-paper shadow-[0_40px_90px_-40px_rgba(0,0,0,0.6)]">
        <div className="flex items-center justify-between border-b border-ink/[0.07] px-5 py-3.5">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-teal" />
            <span className="font-mono text-[9.5px] tracking-[0.16em] text-ink uppercase">
              NORCET · Mini mock
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-full border border-ink/10 px-2 py-0.5 font-mono text-[8px] tracking-[0.14em] text-mutedink uppercase">
              Untimed preview
            </span>
            <span className="rounded-full bg-ink px-2 py-0.5 font-mono text-[8px] tracking-[0.14em] text-sand uppercase">
              {index + 1}/{questions.length}
            </span>
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <span className="rounded-full bg-royal/10 px-2.5 py-1 text-[10px] font-medium text-royal">
              {question.subject}
            </span>
            <span className="font-mono text-[9px] tracking-[0.14em] text-mutedink uppercase">
              Answered {answered.length}/{questions.length}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.28 }}
            >
              <h3 className="mt-4 font-display text-[16.5px] leading-snug font-semibold text-ink sm:text-[18px]">
                {question.question}
              </h3>

              <div
                className="mt-4 space-y-2"
                role="group"
                aria-label="Answer options"
              >
                {question.options.map((option, optionIndex) => {
                  const chosen = selected === optionIndex;
                  const revealCorrect = isAnswered && optionIndex === question.correct;
                  const revealWrong = isAnswered && chosen && !isCorrect;

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => choose(optionIndex)}
                      disabled={isAnswered}
                      aria-pressed={chosen}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-[12px] leading-snug transition-colors",
                        !isAnswered &&
                          "border-ink/10 text-ink hover:border-royal/40 hover:bg-royal/[0.03]",
                        revealCorrect && "border-teal/40 bg-teal-soft text-ink",
                        revealWrong && "border-red-300 bg-red-50 text-ink",
                        isAnswered &&
                          !revealCorrect &&
                          !revealWrong &&
                          "border-ink/[0.07] text-mutedink/70",
                      )}
                    >
                      <span
                        className={cn(
                          "grid size-6 shrink-0 place-items-center rounded-md border font-mono text-[9.5px]",
                          revealCorrect && "border-teal bg-teal text-white",
                          revealWrong && "border-red-400 bg-red-500 text-white",
                          !isAnswered && "border-ink/15 text-mutedink",
                          isAnswered &&
                            !revealCorrect &&
                            !revealWrong &&
                            "border-ink/10 text-mutedink/60",
                        )}
                      >
                        {revealCorrect ? (
                          <Check className="size-3.5" aria-hidden="true" />
                        ) : revealWrong ? (
                          <X className="size-3.5" aria-hidden="true" />
                        ) : (
                          String.fromCharCode(65 + optionIndex)
                        )}
                      </span>
                      <span className="flex-1">{option}</span>
                    </button>
                  );
                })}
              </div>

              <div aria-live="polite">
                <AnimatePresence initial={false}>
                  {isAnswered && (
                    <motion.div
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 rounded-xl border border-ink/[0.07] bg-sand/80 p-3.5">
                        <p
                          className={cn(
                            "flex items-center gap-1.5 font-mono text-[8.5px] tracking-[0.16em] uppercase",
                            isCorrect ? "text-teal-deep" : "text-red-600",
                          )}
                        >
                          {isCorrect ? (
                            <Check className="size-3" aria-hidden="true" />
                          ) : (
                            <X className="size-3" aria-hidden="true" />
                          )}
                          {isCorrect ? "Correct" : "Not quite"}
                        </p>
                        <p className="mt-1.5 text-[11.5px] leading-relaxed text-mutedink">
                          {question.explanation}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {questions.map((_, dot) => (
                <span
                  key={dot}
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    dot === index ? "w-5 bg-ink" : "w-1.5 bg-ink/15",
                  )}
                />
              ))}
            </div>

            {complete && index === questions.length - 1 ? (
              <button
                type="button"
                onClick={restart}
                className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[11.5px] font-medium text-sand transition-colors hover:bg-royal"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                Try again
              </button>
            ) : (
              <button
                type="button"
                onClick={next}
                disabled={!isAnswered || index === questions.length - 1}
                className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[11.5px] font-medium text-sand transition-colors hover:bg-royal disabled:cursor-not-allowed disabled:bg-ink/20 disabled:text-ink/40"
              >
                Next question
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-ink/[0.07] bg-sand/50 px-5 py-3">
          <p className="text-[10px] text-mutedink">Detailed rationales in the full series</p>
          <span className="font-mono text-[8.5px] tracking-[0.14em] text-mutedink uppercase">
            Sample question
          </span>
        </div>
      </div>
    </div>
  );
}
