"use client"

import { useState, useMemo, useEffect } from "react"
import { Search, X, BookOpen, FileText, AlertTriangle, Command } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { chapters } from "@/lib/course-data"
import { cn } from "@/lib/utils"

interface SearchDialogProps {
  isOpen: boolean
  onClose: () => void
  onSelectChapter: (id: number) => void
}

interface SearchResult {
  type: "chapter" | "concept" | "definition" | "trap"
  chapterId: number
  chapterTitle: string
  title: string
  content: string
}

export function SearchDialog({ isOpen, onClose, onSelectChapter }: SearchDialogProps) {
  const [query, setQuery] = useState("")
  const [selectedIndex, setSelectedIndex] = useState(0)

  const results = useMemo(() => {
    if (!query.trim()) return []

    const searchTerms = query.toLowerCase().split(" ").filter(Boolean)
    const matches: SearchResult[] = []

    chapters.forEach((chapter) => {
      const matchesSearch = (text: string) =>
        searchTerms.every((term) => text.toLowerCase().includes(term))

      if (matchesSearch(chapter.title) || matchesSearch(chapter.description)) {
        matches.push({
          type: "chapter",
          chapterId: chapter.id,
          chapterTitle: chapter.title,
          title: chapter.title,
          content: chapter.description,
        })
      }

      chapter.keyConcepts.forEach((concept) => {
        if (matchesSearch(concept.title) || matchesSearch(concept.description)) {
          matches.push({
            type: "concept",
            chapterId: chapter.id,
            chapterTitle: chapter.title,
            title: concept.title,
            content: concept.description,
          })
        }
      })

      chapter.definitions.forEach((def) => {
        if (matchesSearch(def.term) || matchesSearch(def.definition)) {
          matches.push({
            type: "definition",
            chapterId: chapter.id,
            chapterTitle: chapter.title,
            title: def.term,
            content: def.definition,
          })
        }
      })

      chapter.examTraps.forEach((trap) => {
        if (matchesSearch(trap)) {
          matches.push({
            type: "trap",
            chapterId: chapter.id,
            chapterTitle: chapter.title,
            title: "Exam Trap",
            content: trap,
          })
        }
      })
    })

    return matches.slice(0, 15)
  }, [query])

  useEffect(() => {
    setSelectedIndex(0)
  }, [results])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return
      
      if (e.key === "ArrowDown") {
        e.preventDefault()
        setSelectedIndex(i => Math.min(i + 1, results.length - 1))
      } else if (e.key === "ArrowUp") {
        e.preventDefault()
        setSelectedIndex(i => Math.max(i - 1, 0))
      } else if (e.key === "Enter" && results[selectedIndex]) {
        e.preventDefault()
        handleSelect(results[selectedIndex].chapterId)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, results, selectedIndex])

  const handleSelect = (chapterId: number) => {
    onSelectChapter(chapterId)
    onClose()
    setQuery("")
  }

  const typeIcons = {
    chapter: BookOpen,
    concept: BookOpen,
    definition: FileText,
    trap: AlertTriangle,
  }

  const typeColors = {
    chapter: "text-accent",
    concept: "text-emerald-400",
    definition: "text-blue-400",
    trap: "text-rose-400",
  }

  const typeBg = {
    chapter: "bg-accent/10",
    concept: "bg-emerald-500/10",
    definition: "bg-blue-500/10",
    trap: "bg-rose-500/10",
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-background/60 backdrop-blur-xl"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed left-1/2 top-[15%] z-50 w-full max-w-2xl -translate-x-1/2 px-4"
          >
            <div className="overflow-hidden rounded-2xl glass-card border border-white/10 shadow-2xl shadow-black/20">
              {/* Search input */}
              <div className="flex items-center gap-4 border-b border-white/5 px-5 py-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10">
                  <Search className="h-5 w-5 text-accent" />
                </div>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search concepts, definitions, exam traps..."
                  className="flex-1 bg-transparent text-base font-light outline-none placeholder:text-muted-foreground/50"
                  autoFocus
                />
                {query && (
                  <motion.button
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    onClick={() => setQuery("")}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted/50 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </motion.button>
                )}
              </div>

              {/* Results */}
              <div className="max-h-[50vh] overflow-y-auto p-3">
                {!query.trim() ? (
                  <div className="px-4 py-12 text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-muted/30">
                      <Search className="h-8 w-8 text-muted-foreground/50" />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Start typing to search across all chapters
                    </p>
                  </div>
                ) : results.length === 0 ? (
                  <div className="px-4 py-12 text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-500/10">
                      <X className="h-8 w-8 text-rose-400" />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      No results found for &quot;{query}&quot;
                    </p>
                  </div>
                ) : (
                  <div className="space-y-1">
                    {results.map((result, index) => {
                      const Icon = typeIcons[result.type]
                      const isSelected = index === selectedIndex
                      return (
                        <motion.button
                          key={index}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.03 }}
                          onClick={() => handleSelect(result.chapterId)}
                          className={cn(
                            "flex w-full items-start gap-4 rounded-xl p-4 text-left transition-all",
                            isSelected
                              ? "bg-accent/10 ring-1 ring-accent/30"
                              : "hover:bg-muted/30"
                          )}
                        >
                          <div className={cn(
                            "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                            typeBg[result.type]
                          )}>
                            <Icon className={cn("h-5 w-5", typeColors[result.type])} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-3">
                              <span className="font-medium text-foreground">
                                {result.title}
                              </span>
                              <span className="rounded-full bg-muted/50 px-2 py-0.5 text-xs text-muted-foreground">
                                Ch. {result.chapterId}
                              </span>
                            </div>
                            <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">
                              {result.content}
                            </p>
                          </div>
                        </motion.button>
                      )
                    })}
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between border-t border-white/5 px-5 py-3 text-xs text-muted-foreground">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <kbd className="rounded-md bg-muted/50 px-1.5 py-0.5 font-mono">↑</kbd>
                    <kbd className="rounded-md bg-muted/50 px-1.5 py-0.5 font-mono">↓</kbd>
                    <span className="ml-1">Navigate</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className="rounded-md bg-muted/50 px-2 py-0.5 font-mono">↵</kbd>
                    <span className="ml-1">Select</span>
                  </span>
                </div>
                <span className="flex items-center gap-1">
                  <kbd className="rounded-md bg-muted/50 px-1.5 py-0.5 font-mono">Esc</kbd>
                  <span className="ml-1">Close</span>
                </span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
