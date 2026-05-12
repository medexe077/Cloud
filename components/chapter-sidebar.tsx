"use client"

import { motion } from "framer-motion"
import { Clock, CheckCircle2, Target, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"
import { chapters } from "@/lib/course-data"
import { Progress } from "@/components/ui/progress"

interface ChapterSidebarProps {
  activeChapter: number
  onSelectChapter: (id: number) => void
  completedChapters: number[]
}

export function ChapterSidebar({
  activeChapter,
  onSelectChapter,
  completedChapters,
}: ChapterSidebarProps) {
  const progressPercentage = (completedChapters.length / chapters.length) * 100

  return (
    <aside className="sticky top-24 hidden h-fit w-72 shrink-0 lg:block">
      <div className="rounded-3xl glass p-5">
        {/* Header */}
        <div className="flex items-center gap-3 mb-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
            <Sparkles className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-bold text-foreground">Course Chapters</h3>
            <p className="text-xs text-muted-foreground">{chapters.length} chapters to master</p>
          </div>
        </div>

        {/* Progress Card */}
        <div className="rounded-2xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-4 mb-5 border border-primary/10">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-muted-foreground">Your Progress</span>
            <span className="text-sm font-bold text-primary">{Math.round(progressPercentage)}%</span>
          </div>
          <Progress value={progressPercentage} className="h-2 mb-3" />
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{completedChapters.length} completed</span>
            <span>{chapters.length - completedChapters.length} remaining</span>
          </div>
        </div>

        {/* Chapter List */}
        <nav className="space-y-2">
          {chapters.map((chapter, index) => {
            const isActive = activeChapter === chapter.id
            const isCompleted = completedChapters.includes(chapter.id)

            return (
              <motion.button
                key={chapter.id}
                onClick={() => onSelectChapter(chapter.id)}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={cn(
                  "group relative flex w-full items-start gap-3 rounded-xl p-3 text-left transition-all duration-200",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-lg glow-sm"
                    : "hover:bg-muted/50"
                )}
              >
                {/* Chapter Icon */}
                <span
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg transition-all",
                    isActive 
                      ? "bg-primary-foreground/20" 
                      : "bg-muted group-hover:bg-muted/80"
                  )}
                >
                  {chapter.icon}
                </span>

                {/* Chapter Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className={cn(
                      "text-[10px] font-semibold uppercase tracking-wider",
                      isActive ? "text-primary-foreground/70" : "text-muted-foreground"
                    )}>
                      Chapter {chapter.id}
                    </span>
                    {isCompleted && !isActive && (
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                    )}
                    {isCompleted && isActive && (
                      <CheckCircle2 className="h-3.5 w-3.5 text-primary-foreground" />
                    )}
                  </div>
                  <span className={cn(
                    "block truncate text-sm font-semibold",
                    isActive ? "text-primary-foreground" : "text-foreground"
                  )}>
                    {chapter.shortTitle}
                  </span>
                  <div className={cn(
                    "mt-1.5 flex items-center gap-3 text-[10px]",
                    isActive ? "text-primary-foreground/70" : "text-muted-foreground"
                  )}>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {chapter.estimatedTime}
                    </span>
                    <span className="flex items-center gap-1">
                      <Target className="h-3 w-3" />
                      {chapter.mcqs.length} MCQs
                    </span>
                  </div>
                </div>
              </motion.button>
            )
          })}
        </nav>

        {/* Completion Badge */}
        {completedChapters.length === chapters.length && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-5 rounded-2xl bg-gradient-to-r from-emerald-500/20 to-emerald-500/10 p-4 border border-emerald-500/20 text-center"
          >
            <div className="flex items-center justify-center gap-2 mb-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              <span className="font-bold text-emerald-600 dark:text-emerald-400">Course Complete!</span>
            </div>
            <p className="text-xs text-emerald-600/80 dark:text-emerald-400/80">
              You have mastered all chapters
            </p>
          </motion.div>
        )}
      </div>
    </aside>
  )
}
