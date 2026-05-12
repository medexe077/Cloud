"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle2, XCircle, Eye, EyeOff, Lightbulb, Trophy, Flame, Target } from "lucide-react"
import { cn } from "@/lib/utils"
import type { MCQQuestion } from "@/lib/course-data"

interface MCQCardProps {
  question: MCQQuestion
  index: number
}

export function MCQCard({ question, index }: MCQCardProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showExplanation, setShowExplanation] = useState(false)

  const isCorrect = selectedAnswer === question.correctAnswer
  const hasAnswered = selectedAnswer !== null

  const handleSelect = (optionIndex: number) => {
    if (!hasAnswered) {
      setSelectedAnswer(optionIndex)
    }
  }

  const reset = () => {
    setSelectedAnswer(null)
    setShowExplanation(false)
  }

  const difficultyConfig = {
    beginner: {
      icon: <Target className="h-3.5 w-3.5" />,
      class: "badge-beginner",
      label: "Beginner"
    },
    intermediate: {
      icon: <Flame className="h-3.5 w-3.5" />,
      class: "badge-intermediate",
      label: "Intermediate"
    },
    advanced: {
      icon: <Trophy className="h-3.5 w-3.5" />,
      class: "badge-advanced",
      label: "Advanced"
    },
  }

  const config = difficultyConfig[question.difficulty]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.03, duration: 0.4 }}
      className={cn(
        "group relative overflow-hidden rounded-2xl glass p-6 transition-all duration-300",
        hasAnswered && isCorrect && "ring-2 ring-emerald-500/30",
        hasAnswered && !isCorrect && "ring-2 ring-rose-500/30"
      )}
    >
      {/* Background Gradient on Answer */}
      <div className={cn(
        "absolute inset-0 opacity-0 transition-opacity duration-500",
        hasAnswered && isCorrect && "opacity-100 bg-gradient-to-br from-emerald-500/5 via-transparent to-transparent",
        hasAnswered && !isCorrect && "opacity-100 bg-gradient-to-br from-rose-500/5 via-transparent to-transparent"
      )} />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-sm font-bold text-primary">
              {index + 1}
            </span>
            <span className={cn("flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold", config.class)}>
              {config.icon}
              {config.label}
            </span>
          </div>
          {hasAnswered && (
            <button
              onClick={reset}
              className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 rounded-lg hover:bg-muted"
            >
              Try Again
            </button>
          )}
        </div>

        {/* Question */}
        <p className="text-base font-semibold leading-relaxed text-foreground mb-6">
          {question.question}
        </p>

        {/* Options */}
        <div className="space-y-3">
          {question.options.map((option, optionIndex) => {
            const isSelected = selectedAnswer === optionIndex
            const isCorrectAnswer = question.correctAnswer === optionIndex
            const showCorrect = hasAnswered && isCorrectAnswer
            const showIncorrect = hasAnswered && isSelected && !isCorrect

            return (
              <motion.button
                key={optionIndex}
                onClick={() => handleSelect(optionIndex)}
                disabled={hasAnswered}
                whileHover={!hasAnswered ? { scale: 1.01 } : {}}
                whileTap={!hasAnswered ? { scale: 0.99 } : {}}
                className={cn(
                  "flex w-full items-start gap-4 rounded-xl border-2 p-4 text-left transition-all duration-200",
                  !hasAnswered && "border-border/50 hover:border-primary/50 hover:bg-primary/5 cursor-pointer",
                  hasAnswered && "cursor-default",
                  showCorrect && "border-emerald-500 bg-emerald-500/10",
                  showIncorrect && "border-rose-500 bg-rose-500/10",
                  hasAnswered && !showCorrect && !showIncorrect && "border-border/30 opacity-60"
                )}
              >
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold transition-all",
                    !hasAnswered && "bg-muted text-muted-foreground",
                    showCorrect && "bg-emerald-500 text-white",
                    showIncorrect && "bg-rose-500 text-white",
                    hasAnswered && !showCorrect && !showIncorrect && "bg-muted/50 text-muted-foreground/50"
                  )}
                >
                  {String.fromCharCode(65 + optionIndex)}
                </span>
                <span className={cn(
                  "flex-1 text-sm leading-relaxed pt-1",
                  showCorrect && "text-emerald-700 dark:text-emerald-300 font-medium",
                  showIncorrect && "text-rose-700 dark:text-rose-300",
                  hasAnswered && !showCorrect && !showIncorrect && "text-muted-foreground"
                )}>
                  {option}
                </span>
                {showCorrect && (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500 mt-1" />
                )}
                {showIncorrect && (
                  <XCircle className="h-5 w-5 shrink-0 text-rose-500 mt-1" />
                )}
              </motion.button>
            )
          })}
        </div>

        {/* Result & Explanation */}
        <AnimatePresence>
          {hasAnswered && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-6 overflow-hidden"
            >
              {/* Result Badge */}
              <div className={cn(
                "flex items-center gap-3 p-4 rounded-xl mb-4",
                isCorrect ? "bg-emerald-500/10 border border-emerald-500/20" : "bg-rose-500/10 border border-rose-500/20"
              )}>
                {isCorrect ? (
                  <>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20">
                      <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                    </div>
                    <div>
                      <p className="font-bold text-emerald-600 dark:text-emerald-400">Correct!</p>
                      <p className="text-xs text-emerald-600/80 dark:text-emerald-400/80">You got this one right</p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/20">
                      <XCircle className="h-5 w-5 text-rose-500" />
                    </div>
                    <div>
                      <p className="font-bold text-rose-600 dark:text-rose-400">Incorrect</p>
                      <p className="text-xs text-rose-600/80 dark:text-rose-400/80">
                        The correct answer is {String.fromCharCode(65 + question.correctAnswer)}
                      </p>
                    </div>
                  </>
                )}
              </div>

              {/* Explanation Toggle */}
              <button
                onClick={() => setShowExplanation(!showExplanation)}
                className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
              >
                {showExplanation ? (
                  <>
                    <EyeOff className="h-4 w-4" />
                    Hide Explanation
                  </>
                ) : (
                  <>
                    <Eye className="h-4 w-4" />
                    Show Explanation
                  </>
                )}
              </button>

              {/* Explanation Content */}
              <AnimatePresence>
                {showExplanation && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="mt-4 overflow-hidden"
                  >
                    <div className="flex gap-4 rounded-xl bg-gradient-to-r from-amber-500/10 to-orange-500/5 p-5 border border-amber-500/20">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/20">
                        <Lightbulb className="h-5 w-5 text-amber-500" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-amber-600 dark:text-amber-400 mb-2">Explanation</p>
                        <p className="text-sm leading-relaxed text-amber-700 dark:text-amber-300">
                          {question.explanation}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
