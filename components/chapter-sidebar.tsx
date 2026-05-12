"use client"

import { motion } from "framer-motion"
import { Clock, CheckCircle2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { chapters } from "@/lib/course-data"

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
  return (
    <aside className="sticky top-24 hidden h-fit w-72 shrink-0 lg:block">
      <div className="rounded-2xl border border-border/50 bg-card/50 p-4 backdrop-blur-sm">
        <h3 className="mb-4 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Chapters
        </h3>
        <nav className="space-y-1">
          {chapters.map((chapter) => {
            const isActive = activeChapter === chapter.id
            const isCompleted = completedChapters.includes(chapter.id)

            return (
              <button
                key={chapter.id}
                onClick={() => onSelectChapter(chapter.id)}
                className={cn(
                  "group relative flex w-full items-start gap-3 rounded-xl p-3 text-left transition-all",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeChapter"
                    className="absolute inset-0 rounded-xl bg-primary/10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span
                  className={cn(
                    "relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-lg",
                    isActive ? "bg-primary/20" : "bg-muted"
                  )}
                >
                  {chapter.icon}
                </span>
                <div className="relative flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium opacity-60">
                      Ch. {chapter.id}
                    </span>
                    {isCompleted && (
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                    )}
                  </div>
                  <span
                    className={cn(
                      "block truncate text-sm font-medium",
                      isActive && "text-primary"
                    )}
                  >
                    {chapter.shortTitle}
                  </span>
                  <div className="mt-1 flex items-center gap-1 text-xs opacity-60">
                    <Clock className="h-3 w-3" />
                    {chapter.estimatedTime}
                  </div>
                </div>
              </button>
            )
          })}
        </nav>

        {/* Progress indicator */}
        <div className="mt-6 border-t border-border/50 pt-4">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-medium">
              {completedChapters.length}/{chapters.length}
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-muted">
            <motion.div
              className="h-full bg-gradient-to-r from-primary to-primary/70"
              initial={{ width: 0 }}
              animate={{
                width: `${(completedChapters.length / chapters.length) * 100}%`,
              }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>
    </aside>
  )
}
