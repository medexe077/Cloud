"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Search,
  ArrowLeft,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Sparkles,
  BookOpen,
} from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { LandingHero } from "@/components/landing-hero"
import { ChapterSidebar } from "@/components/chapter-sidebar"
import { ChapterContent } from "@/components/chapter-content"
import { SearchDialog } from "@/components/search-dialog"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { chapters, courseInfo } from "@/lib/course-data"
import { cn } from "@/lib/utils"

type View = "landing" | "chapter"

export default function CloudComputingCourse() {
  const [view, setView] = useState<View>("landing")
  const [activeChapter, setActiveChapter] = useState(1)
  const [completedChapters, setCompletedChapters] = useState<number[]>([])
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Load completed chapters from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("completedChapters")
    if (saved) {
      setCompletedChapters(JSON.parse(saved))
    }
  }, [])

  // Save completed chapters to localStorage
  useEffect(() => {
    localStorage.setItem("completedChapters", JSON.stringify(completedChapters))
  }, [completedChapters])

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setSearchOpen(true)
      }
      if (e.key === "Escape") {
        setSearchOpen(false)
        setMobileMenuOpen(false)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  const handleStartLearning = useCallback(() => {
    setView("chapter")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  const handleSelectChapter = useCallback((id: number) => {
    setActiveChapter(id)
    setView("chapter")
    setMobileMenuOpen(false)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  const handleBackToLanding = useCallback(() => {
    setView("landing")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  const handleMarkComplete = useCallback(() => {
    if (!completedChapters.includes(activeChapter)) {
      setCompletedChapters((prev) => [...prev, activeChapter])
    }
  }, [activeChapter, completedChapters])

  const handleNextChapter = useCallback(() => {
    if (activeChapter < chapters.length) {
      setActiveChapter(activeChapter + 1)
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }, [activeChapter])

  const handlePrevChapter = useCallback(() => {
    if (activeChapter > 1) {
      setActiveChapter(activeChapter - 1)
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }, [activeChapter])

  const currentChapter = chapters.find((c) => c.id === activeChapter)
  const progressPercentage = (completedChapters.length / chapters.length) * 100

  return (
    <div className="min-h-screen bg-background">
      {/* Premium Header */}
      <header className="sticky top-0 z-40 border-b border-border/50 glass">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <div className="flex items-center gap-4">
            {view === "chapter" && (
              <motion.button
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                onClick={handleBackToLanding}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Back</span>
              </motion.button>
            )}
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10">
                <Sparkles className="h-4 w-4 text-primary" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-sm font-bold text-foreground">{courseInfo.title}</h1>
                <p className="text-xs text-muted-foreground">{courseInfo.subtitle}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Progress indicator */}
            {view === "chapter" && completedChapters.length > 0 && (
              <div className="hidden md:flex items-center gap-3 px-4 py-2 rounded-xl glass">
                <BookOpen className="h-4 w-4 text-primary" />
                <div className="w-24">
                  <Progress value={progressPercentage} className="h-1.5" />
                </div>
                <span className="text-xs font-medium text-muted-foreground">
                  {completedChapters.length}/{chapters.length}
                </span>
              </div>
            )}

            {/* Search button */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSearchOpen(true)}
              className="hidden sm:flex items-center gap-2 rounded-xl glass border-border/50"
            >
              <Search className="h-4 w-4" />
              <span className="text-muted-foreground">Search...</span>
              <kbd className="pointer-events-none hidden h-5 select-none items-center gap-1 rounded-md border bg-muted px-1.5 font-mono text-[10px] font-medium sm:flex">
                <span className="text-xs">⌘</span>K
              </kbd>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSearchOpen(true)}
              className="sm:hidden rounded-xl"
            >
              <Search className="h-5 w-5" />
            </Button>

            <ThemeToggle />

            {/* Mobile menu button */}
            {view === "chapter" && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden rounded-xl"
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {mobileMenuOpen && view === "chapter" && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 z-50 w-80 glass border-r border-border/50 p-6 lg:hidden"
            >
              <div className="mb-6 flex items-center justify-between">
                <h2 className="font-bold text-lg">Chapters</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
              
              {/* Progress */}
              <div className="mb-6 p-4 rounded-xl bg-primary/5 border border-primary/10">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-muted-foreground">Progress</span>
                  <span className="text-xs font-bold text-primary">{Math.round(progressPercentage)}%</span>
                </div>
                <Progress value={progressPercentage} className="h-2" />
              </div>
              
              <nav className="space-y-2">
                {chapters.map((chapter) => (
                  <button
                    key={chapter.id}
                    onClick={() => handleSelectChapter(chapter.id)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-xl p-4 text-left transition-all",
                      activeChapter === chapter.id
                        ? "bg-primary/10 text-primary border border-primary/20"
                        : "text-muted-foreground hover:bg-muted/50"
                    )}
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted text-lg">
                      {chapter.icon}
                    </span>
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] uppercase tracking-wider opacity-60">Chapter {chapter.id}</span>
                      <p className="text-sm font-semibold truncate">{chapter.shortTitle}</p>
                    </div>
                    {completedChapters.includes(chapter.id) && (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
                    )}
                  </button>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main content */}
      <main>
        <AnimatePresence mode="wait">
          {view === "landing" ? (
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <LandingHero onStartLearning={handleStartLearning} onSelectChapter={handleSelectChapter} />
            </motion.div>
          ) : (
            <motion.div
              key="chapter"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mx-auto max-w-7xl px-4 py-8"
            >
              <div className="flex gap-8">
                {/* Sidebar */}
                <ChapterSidebar
                  activeChapter={activeChapter}
                  onSelectChapter={handleSelectChapter}
                  completedChapters={completedChapters}
                />

                {/* Chapter content */}
                <div className="min-w-0 flex-1">
                  {currentChapter && (
                    <>
                      <ChapterContent chapter={currentChapter} />

                      {/* Navigation footer */}
                      <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl glass p-6"
                      >
                        <Button
                          variant="outline"
                          onClick={handlePrevChapter}
                          disabled={activeChapter === 1}
                          className="w-full sm:w-auto gap-2 rounded-xl"
                        >
                          <ChevronLeft className="h-4 w-4" />
                          Previous Chapter
                        </Button>

                        <Button
                          onClick={handleMarkComplete}
                          variant={completedChapters.includes(activeChapter) ? "outline" : "default"}
                          className={cn(
                            "w-full sm:w-auto gap-2 rounded-xl",
                            completedChapters.includes(activeChapter) && "border-emerald-500/50 text-emerald-600 dark:text-emerald-400"
                          )}
                        >
                          <CheckCircle2 className="h-4 w-4" />
                          {completedChapters.includes(activeChapter) ? "Completed" : "Mark Complete"}
                        </Button>

                        <Button
                          variant="outline"
                          onClick={handleNextChapter}
                          disabled={activeChapter === chapters.length}
                          className="w-full sm:w-auto gap-2 rounded-xl"
                        >
                          Next Chapter
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      </motion.div>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Search dialog */}
      <SearchDialog
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectChapter={handleSelectChapter}
      />
    </div>
  )
}
