"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle2, XCircle, Eye, EyeOff, Lightbulb } from "lucide-react"
import { cn } from "@/lib/utils"
import type { MCQQuestion } from "@/lib/course-data"

interface MCQCardProps {
  question: MCQQuestion
  index: number
}

export function MCQCard({ question, index }: MCQCardProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showAnswer, setShowAnswer] = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)

  const isCorrect = selectedAnswer === question.correctAnswer
  const hasAnswered = selectedAnswer !== null

  const handleSelect = (optionIndex: number) => {
    if (!hasAnswered) {
      setSelectedAnswer(optionIndex)
      setShowAnswer(true)
    }
  }

  const reset = () => {
    setSelectedAnswer(null)
    setShowAnswer(false)
    setShowExplanation(false)
  }

  const difficultyColors = {
    beginner: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    intermediate: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    advanced: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="rounded-xl border border-border/50 bg-card/50 p-5 backdrop-blur-sm"
    >
      <div className="mb-4 flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
            {index + 1}
          </span>
          <span
            className={cn(
              "rounded-full px-2.5 py-0.5 text-xs font-medium capitalize",
              difficultyColors[question.difficulty]
            )}
          >
            {question.difficulty}
          </span>
        </div>
        {hasAnswered && (
          <button
            onClick={reset}
            className="text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            Reset
          </button>
        )}
      </div>

      <p className="mb-4 text-sm font-medium leading-relaxed">
        {question.question}
      </p>

      <div className="space-y-2">
        {question.options.map((option, optionIndex) => {
          const isSelected = selectedAnswer === optionIndex
          const isCorrectAnswer = question.correctAnswer === optionIndex
          const showCorrect = showAnswer && isCorrectAnswer
          const showIncorrect = showAnswer && isSelected && !isCorrect

          return (
            <button
              key={optionIndex}
              onClick={() => handleSelect(optionIndex)}
              disabled={hasAnswered}
              className={cn(
                "flex w-full items-center gap-3 rounded-lg border p-3 text-left text-sm transition-all",
                !hasAnswered && "hover:border-primary/50 hover:bg-primary/5",
                hasAnswered && "cursor-default",
                showCorrect && "border-emerald-500 bg-emerald-500/10",
                showIncorrect && "border-rose-500 bg-rose-500/10",
                !showCorrect && !showIncorrect && "border-border/50"
              )}
            >
              <span
                className={cn(
                  "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs font-medium",
                  showCorrect && "border-emerald-500 bg-emerald-500 text-white",
                  showIncorrect && "border-rose-500 bg-rose-500 text-white",
                  !showCorrect && !showIncorrect && "border-muted-foreground/30"
                )}
              >
                {String.fromCharCode(65 + optionIndex)}
              </span>
              <span className="flex-1">{option}</span>
              {showCorrect && (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
              )}
              {showIncorrect && (
                <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
              )}
            </button>
          )
        })}
      </div>

      <AnimatePresence>
        {showAnswer && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 overflow-hidden"
          >
            <div
              className={cn(
                "mb-3 flex items-center gap-2 text-sm font-medium",
                isCorrect ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"
              )}
            >
              {isCorrect ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  Correct!
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4" />
                  Incorrect
                </>
              )}
            </div>

            <button
              onClick={() => setShowExplanation(!showExplanation)}
              className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              {showExplanation ? (
                <EyeOff className="h-3.5 w-3.5" />
              ) : (
                <Eye className="h-3.5 w-3.5" />
              )}
              {showExplanation ? "Hide" : "Show"} explanation
            </button>

            <AnimatePresence>
              {showExplanation && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-3 overflow-hidden"
                >
                  <div className="flex gap-2 rounded-lg bg-primary/5 p-3 text-xs leading-relaxed text-muted-foreground">
                    <Lightbulb className="h-4 w-4 shrink-0 text-amber-500" />
                    {question.explanation}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
