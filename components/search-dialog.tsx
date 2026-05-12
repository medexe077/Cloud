"use client"

import { useState, useMemo } from "react"
import { Search, X, BookOpen, FileText, AlertTriangle } from "lucide-react"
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

  const results = useMemo(() => {
    if (!query.trim()) return []

    const searchTerms = query.toLowerCase().split(" ").filter(Boolean)
    const matches: SearchResult[] = []

    chapters.forEach((chapter) => {
      const matchesSearch = (text: string) =>
        searchTerms.every((term) => text.toLowerCase().includes(term))

      // Search chapter title
      if (matchesSearch(chapter.title) || matchesSearch(chapter.description)) {
        matches.push({
          type: "chapter",
          chapterId: chapter.id,
          chapterTitle: chapter.title,
          title: chapter.title,
          content: chapter.description,
        })
      }

      // Search concepts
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

      // Search definitions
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

      // Search exam traps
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

    return matches.slice(0, 20)
  }, [query])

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
    chapter: "text-primary",
    concept: "text-emerald-500",
    definition: "text-blue-500",
    trap: "text-rose-500",
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm"
          />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="fixed left-1/2 top-[10%] z-50 w-full max-w-xl -translate-x-1/2 p-4"
          >
            <div className="overflow-hidden rounded-2xl border border-border/50 bg-card shadow-2xl">
              {/* Search input */}
              <div className="flex items-center gap-3 border-b border-border/50 px-4 py-3">
                <Search className="h-5 w-5 text-muted-foreground" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search concepts, definitions, exam traps..."
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                  autoFocus
                />
                {query && (
                  <button
                    onClick={() => setQuery("")}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Results */}
              <div className="max-h-[60vh] overflow-y-auto p-2">
                {!query.trim() ? (
                  <div className="px-4 py-8 text-center text-sm text-muted-foreground">
                    Start typing to search...
                  </div>
                ) : results.length === 0 ? (
                  <div className="px-4 py-8 text-center text-sm text-muted-foreground">
                    No results found for &quot;{query}&quot;
                  </div>
                ) : (
                  <div className="space-y-1">
                    {results.map((result, index) => {
                      const Icon = typeIcons[result.type]
                      return (
                        <button
                          key={index}
                          onClick={() => handleSelect(result.chapterId)}
                          className="flex w-full items-start gap-3 rounded-lg p-3 text-left transition-colors hover:bg-muted/50"
                        >
                          <Icon
                            className={cn(
                              "mt-0.5 h-4 w-4 shrink-0",
                              typeColors[result.type]
                            )}
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium">
                                {result.title}
                              </span>
                              <span className="text-xs text-muted-foreground">
                                Ch. {result.chapterId}
                              </span>
                            </div>
                            <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
                              {result.content}
                            </p>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>

              {/* Footer hint */}
              <div className="border-t border-border/50 px-4 py-2 text-center text-xs text-muted-foreground">
                Press <kbd className="rounded bg-muted px-1.5 py-0.5">Esc</kbd> to close
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
