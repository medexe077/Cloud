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
} from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { LandingHero } from "@/components/landing-hero"
import { ChapterSidebar } from "@/components/chapter-sidebar"
import { ChapterContent } from "@/components/chapter-content"
import { SearchDialog } from "@/components/search-dialog"
import { Button } from "@/components/ui/button"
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

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <div className="flex items-center gap-4">
            {view === "chapter" && (
              <button
                onClick={handleBackToLanding}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Back</span>
              </button>
            )}
            <h1 className="font-semibold">{courseInfo.title}</h1>
          </div>

          <div className="flex items-center gap-2">
            {/* Search button */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSearchOpen(true)}
              className="hidden sm:flex items-center gap-2"
            >
              <Search className="h-4 w-4" />
              <span className="text-muted-foreground">Search...</span>
              <kbd className="pointer-events-none hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium sm:flex">
                <span className="text-xs">⌘</span>K
              </kbd>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSearchOpen(true)}
              className="sm:hidden"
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
                className="lg:hidden"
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
              className="fixed inset-y-0 left-0 z-50 w-80 border-r border-border bg-background p-4 lg:hidden"
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-semibold">Chapters</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <nav className="space-y-1">
                {chapters.map((chapter) => (
                  <button
                    key={chapter.id}
                    onClick={() => handleSelectChapter(chapter.id)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-lg p-3 text-left transition-colors",
                      activeChapter === chapter.id
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-muted"
                    )}
                  >
                    <span className="text-xl">{chapter.icon}</span>
                    <div>
                      <span className="text-xs opacity-60">Ch. {chapter.id}</span>
                      <p className="text-sm font-medium">{chapter.shortTitle}</p>
                    </div>
                    {completedChapters.includes(chapter.id) && (
                      <CheckCircle2 className="ml-auto h-4 w-4 text-emerald-500" />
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
              <LandingHero onStartLearning={handleStartLearning} />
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
                      {/* Chapter header */}
                      <motion.div
                        key={currentChapter.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8"
                      >
                        <div className="mb-4 flex items-center gap-3">
                          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-2xl">
                            {currentChapter.icon}
                          </span>
                          <div>
                            <span className="text-sm text-muted-foreground">
                              Chapter {currentChapter.id}
                            </span>
                            <h2 className="text-2xl font-bold">
                              {currentChapter.title}
                            </h2>
                          </div>
                        </div>
                        <p className="text-muted-foreground">
                          {currentChapter.description}
                        </p>
                      </motion.div>

                      {/* Chapter content */}
                      <ChapterContent chapter={currentChapter} />

                      {/* Navigation footer */}
                      <div className="mt-12 flex items-center justify-between border-t border-border/50 pt-8">
                        <Button
                          variant="outline"
                          onClick={handlePrevChapter}
                          disabled={activeChapter === 1}
                          className="gap-2"
                        >
                          <ChevronLeft className="h-4 w-4" />
                          Previous
                        </Button>

                        <Button
                          onClick={handleMarkComplete}
                          variant={
                            completedChapters.includes(activeChapter)
                              ? "outline"
                              : "default"
                          }
                          className="gap-2"
                        >
                          <CheckCircle2 className="h-4 w-4" />
                          {completedChapters.includes(activeChapter)
                            ? "Completed"
                            : "Mark Complete"}
                        </Button>

                        <Button
                          variant="outline"
                          onClick={handleNextChapter}
                          disabled={activeChapter === chapters.length}
                          className="gap-2"
                        >
                          Next
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      </div>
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
