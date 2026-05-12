"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  BookOpen,
  Target,
  AlertTriangle,
  Brain,
  Zap,
  HelpCircle,
  Copy,
  Check,
  Lightbulb,
  FileText,
  ChevronRight,
  Sparkles,
  GraduationCap,
  Eye,
  Shuffle,
  RotateCcw,
  Trophy,
  Flame,
  Clock,
} from "lucide-react"
import { cn } from "@/lib/utils"
import type { Chapter, MCQQuestion } from "@/lib/course-data"
import { MermaidDiagram } from "./mermaid-diagram"
import { MCQCard } from "./mcq-card"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

interface ChapterContentProps {
  chapter: Chapter
}

const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
}

export function ChapterContent({ chapter }: ChapterContentProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)
  const [activeQuizTab, setActiveQuizTab] = useState<"beginner" | "intermediate" | "advanced">("beginner")
  const [quizMode, setQuizMode] = useState<"practice" | "exam">("practice")
  const [shuffledQuestions, setShuffledQuestions] = useState<MCQQuestion[]>([])
  const [examScore, setExamScore] = useState({ correct: 0, total: 0, completed: false })

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text)
    setCopiedIndex(index)
    setTimeout(() => setCopiedIndex(null), 2000)
  }

  const filteredMCQs = useMemo(() => {
    const filtered = chapter.mcqs.filter((q) => q.difficulty === activeQuizTab)
    if (quizMode === "exam" && shuffledQuestions.length > 0) {
      return shuffledQuestions.filter((q) => q.difficulty === activeQuizTab)
    }
    return filtered
  }, [chapter.mcqs, activeQuizTab, quizMode, shuffledQuestions])

  const mcqCounts = useMemo(() => ({
    beginner: chapter.mcqs.filter((q) => q.difficulty === "beginner").length,
    intermediate: chapter.mcqs.filter((q) => q.difficulty === "intermediate").length,
    advanced: chapter.mcqs.filter((q) => q.difficulty === "advanced").length,
  }), [chapter.mcqs])

  const startExamMode = () => {
    const shuffled = [...chapter.mcqs].sort(() => Math.random() - 0.5)
    setShuffledQuestions(shuffled)
    setQuizMode("exam")
    setExamScore({ correct: 0, total: 0, completed: false })
  }

  const resetQuiz = () => {
    setQuizMode("practice")
    setShuffledQuestions([])
    setExamScore({ correct: 0, total: 0, completed: false })
  }

  return (
    <div className="space-y-16">
      {/* Chapter Hero Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl glass p-8 md:p-12"
      >
        <div className="absolute inset-0 mesh-bg opacity-50" />
        <div className="relative z-10">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary">
              Chapter {chapter.id}
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs bg-muted text-muted-foreground">
              <Clock className="h-3 w-3" />
              {chapter.estimatedTime}
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs bg-muted text-muted-foreground">
              <Target className="h-3 w-3" />
              {chapter.mcqs.length} MCQs
            </span>
          </div>
          
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 leading-tight">
            {chapter.title}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
            {chapter.description}
          </p>

          {/* Quick Stats */}
          <div className="flex flex-wrap gap-4 mt-8">
            <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
              <GraduationCap className="h-5 w-5 text-emerald-500" />
              <div>
                <p className="text-xs text-emerald-600 dark:text-emerald-400">Concepts</p>
                <p className="text-sm font-semibold text-foreground">{chapter.keyConcepts.length} Key Ideas</p>
              </div>
            </div>
            <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20">
              <AlertTriangle className="h-5 w-5 text-amber-500" />
              <div>
                <p className="text-xs text-amber-600 dark:text-amber-400">Traps</p>
                <p className="text-sm font-semibold text-foreground">{chapter.examTraps.length} Warnings</p>
              </div>
            </div>
            <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-primary/10 border border-primary/20">
              <Brain className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-primary">Memory</p>
                <p className="text-sm font-semibold text-foreground">{chapter.memoryTricks.length} Mnemonics</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Overview Section */}
      <PremiumSection
        icon={<BookOpen className="h-5 w-5" />}
        title="The Big Picture"
        subtitle="Understand before you memorize"
        badge="Overview"
        badgeColor="primary"
      >
        <div className="rounded-2xl glass p-6 md:p-8">
          <div className="prose prose-sm dark:prose-invert max-w-none">
            <div className="text-muted-foreground leading-relaxed whitespace-pre-line text-base">
              {chapter.overview.split('\n').map((paragraph, idx) => (
                <p key={idx} className="mb-4 last:mb-0">
                  {paragraph.split('**').map((part, i) => 
                    i % 2 === 1 ? (
                      <span key={i} className="font-semibold text-foreground">{part}</span>
                    ) : part
                  )}
                </p>
              ))}
            </div>
          </div>
        </div>
      </PremiumSection>

      {/* Key Concepts Section */}
      <PremiumSection
        icon={<Sparkles className="h-5 w-5" />}
        title="Core Concepts"
        subtitle="One powerful idea at a time"
        badge="Learn"
        badgeColor="emerald"
      >
        <div className="grid gap-5 md:grid-cols-2">
          {chapter.keyConcepts.map((concept, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              className="group relative overflow-hidden rounded-2xl glass p-6 premium-card"
            >
              {/* Hover Gradient */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-primary/5 via-transparent to-transparent" />
              
              <div className="relative z-10">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <h4 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {concept.title}
                  </h4>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-xs font-bold text-primary">
                    {index + 1}
                  </span>
                </div>
                
                <p className="text-sm leading-relaxed text-muted-foreground mb-4">
                  {concept.description}
                </p>
                
                {concept.analogy && (
                  <div className="flex gap-3 rounded-xl bg-gradient-to-r from-amber-500/10 to-orange-500/5 p-4 border border-amber-500/20">
                    <Lightbulb className="h-5 w-5 shrink-0 text-amber-500 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold text-amber-600 dark:text-amber-400 mb-1">Think of it like...</p>
                      <p className="text-sm text-amber-700 dark:text-amber-300 leading-relaxed">
                        {concept.analogy}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </PremiumSection>

      {/* Definitions Section */}
      <PremiumSection
        icon={<FileText className="h-5 w-5" />}
        title="Essential Definitions"
        subtitle="Exam-ready terminology with trap alerts"
        badge="Memorize"
        badgeColor="blue"
      >
        <Accordion type="multiple" className="space-y-3">
          {chapter.definitions.map((def, index) => (
            <AccordionItem
              key={index}
              value={`def-${index}`}
              className="rounded-2xl glass overflow-hidden border-0 data-[state=open]:ring-2 data-[state=open]:ring-primary/20 transition-all"
            >
              <AccordionTrigger className="px-6 py-5 hover:no-underline hover:bg-primary/5 transition-colors">
                <div className="flex items-center gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-sm font-bold text-primary">
                    {index + 1}
                  </span>
                  <span className="text-left font-bold text-foreground">{def.term}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-6">
                <div className="ml-13 space-y-4">
                  <p className="text-sm leading-relaxed text-muted-foreground pl-13">
                    {def.definition}
                  </p>
                  
                  <div className="flex flex-col gap-3 pl-13">
                    {def.examTip && (
                      <div className="flex gap-3 rounded-xl bg-emerald-500/10 p-4 border border-emerald-500/20">
                        <Check className="h-5 w-5 shrink-0 text-emerald-500 mt-0.5" />
                        <div>
                          <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-1">Exam Tip</p>
                          <p className="text-sm text-emerald-700 dark:text-emerald-300">{def.examTip}</p>
                        </div>
                      </div>
                    )}
                    
                    {def.mcqTrap && (
                      <div className="flex gap-3 rounded-xl bg-rose-500/10 p-4 border border-rose-500/20">
                        <AlertTriangle className="h-5 w-5 shrink-0 text-rose-500 mt-0.5" />
                        <div>
                          <p className="text-xs font-semibold text-rose-600 dark:text-rose-400 mb-1">MCQ Trap Alert</p>
                          <p className="text-sm text-rose-700 dark:text-rose-300">{def.mcqTrap}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </PremiumSection>

      {/* Visual Diagrams Section */}
      {chapter.diagrams.length > 0 && (
        <PremiumSection
          icon={<Eye className="h-5 w-5" />}
          title="Visual Architecture"
          subtitle="See the connections, understand the flow"
          badge="Visualize"
          badgeColor="violet"
        >
          <div className="grid gap-6 lg:grid-cols-2">
            {chapter.diagrams.map((diagram, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1 }}
              >
                <MermaidDiagram code={diagram.code} title={diagram.title} />
              </motion.div>
            ))}
          </div>
        </PremiumSection>
      )}

      {/* Comparison Tables Section */}
      {chapter.comparisonTables.length > 0 && (
        <PremiumSection
          icon={<Target className="h-5 w-5" />}
          title="Key Comparisons"
          subtitle="Distinctions that make the difference"
          badge="Compare"
          badgeColor="cyan"
        >
          <div className="space-y-6">
            {chapter.comparisonTables.map((table, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1 }}
                className="overflow-hidden rounded-2xl glass"
              >
                <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent px-6 py-4 border-b border-border/50">
                  <h4 className="font-bold text-foreground">{table.title}</h4>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-muted/30">
                        {table.headers.map((header, i) => (
                          <th key={i} className="px-6 py-4 text-left font-semibold text-foreground first:pl-6 last:pr-6">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {table.rows.map((row, rowIndex) => (
                        <tr key={rowIndex} className="border-t border-border/30 hover:bg-primary/5 transition-colors">
                          {row.map((cell, cellIndex) => (
                            <td key={cellIndex} className={cn("px-6 py-4", cellIndex === 0 && "font-medium text-foreground")}>
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            ))}
          </div>
        </PremiumSection>
      )}

      {/* Exam Traps Section */}
      <PremiumSection
        icon={<AlertTriangle className="h-5 w-5" />}
        title="Exam Traps"
        subtitle="Professor tricks you must avoid"
        badge="Danger"
        badgeColor="rose"
      >
        <div className="grid gap-4 md:grid-cols-2">
          {chapter.examTraps.map((trap, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.03 }}
              className="group flex items-start gap-4 rounded-2xl bg-gradient-to-r from-rose-500/10 via-rose-500/5 to-transparent p-5 border border-rose-500/20 hover:border-rose-500/40 transition-colors"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-500/20">
                <AlertTriangle className="h-5 w-5 text-rose-500" />
              </div>
              <div>
                <p className="text-xs font-semibold text-rose-600 dark:text-rose-400 mb-1">Trap #{index + 1}</p>
                <p className="text-sm leading-relaxed text-rose-700 dark:text-rose-300">
                  {trap}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </PremiumSection>

      {/* Memory Tricks Section */}
      <PremiumSection
        icon={<Brain className="h-5 w-5" />}
        title="Memory Optimization"
        subtitle="Remember in seconds, recall in exams"
        badge="Memorize"
        badgeColor="purple"
      >
        <div className="grid gap-5 md:grid-cols-2">
          {chapter.memoryTricks.map((trick, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.05 }}
              className="group relative overflow-hidden rounded-2xl glass p-6 premium-card"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                    <Brain className="h-5 w-5 text-primary" />
                  </div>
                  <h4 className="font-bold text-foreground">{trick.concept}</h4>
                </div>
                <div className="rounded-xl bg-gradient-to-r from-primary/10 to-primary/5 p-4 border border-primary/20">
                  <p className="text-sm font-semibold text-primary leading-relaxed">
                    {trick.mnemonic}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </PremiumSection>

      {/* Quick Revision Section */}
      <PremiumSection
        icon={<Zap className="h-5 w-5" />}
        title="Quick Revision"
        subtitle="5-minute pre-exam cheat sheet"
        badge="Review"
        badgeColor="amber"
      >
        <div className="rounded-2xl glass p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20">
                <FileText className="h-5 w-5 text-amber-500" />
              </div>
              <div>
                <h4 className="font-bold text-foreground">Chapter Cheat Sheet</h4>
                <p className="text-xs text-muted-foreground">{chapter.quickRevision.length} key points</p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => copyToClipboard(chapter.quickRevision.join("\n"), -1)}
              className="gap-2"
            >
              {copiedIndex === -1 ? (
                <>
                  <Check className="h-4 w-4" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy All
                </>
              )}
            </Button>
          </div>
          
          <div className="space-y-3">
            {chapter.quickRevision.map((point, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.03 }}
                className="flex items-start gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors group"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-500/20 text-xs font-bold text-amber-600 dark:text-amber-400">
                  {index + 1}
                </span>
                <p className="text-sm leading-relaxed text-muted-foreground group-hover:text-foreground transition-colors">
                  {point}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </PremiumSection>

      {/* MCQ Section - Full Experience */}
      <PremiumSection
        icon={<HelpCircle className="h-5 w-5" />}
        title="Practice MCQs"
        subtitle="Master your knowledge with exam-style questions"
        badge="Test"
        badgeColor="indigo"
        fullWidth
      >
        {/* MCQ Stats Header */}
        <div className="rounded-2xl glass p-6 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{chapter.mcqs.length}</p>
                  <p className="text-xs text-muted-foreground">Total Questions</p>
                </div>
              </div>
              
              <div className="h-12 w-px bg-border hidden sm:block" />
              
              <div className="flex gap-4">
                <div className="text-center">
                  <p className="text-lg font-bold text-emerald-500">{mcqCounts.beginner}</p>
                  <p className="text-xs text-muted-foreground">Beginner</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-amber-500">{mcqCounts.intermediate}</p>
                  <p className="text-xs text-muted-foreground">Intermediate</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-rose-500">{mcqCounts.advanced}</p>
                  <p className="text-xs text-muted-foreground">Advanced</p>
                </div>
              </div>
            </div>
            
            <div className="flex gap-2">
              {quizMode === "practice" ? (
                <Button onClick={startExamMode} className="gap-2">
                  <Shuffle className="h-4 w-4" />
                  Start Exam Mode
                </Button>
              ) : (
                <Button variant="outline" onClick={resetQuiz} className="gap-2">
                  <RotateCcw className="h-4 w-4" />
                  Reset
                </Button>
              )}
            </div>
          </div>
          
          {quizMode === "exam" && (
            <div className="mt-4 pt-4 border-t border-border/50">
              <div className="flex items-center gap-4">
                <Flame className="h-5 w-5 text-orange-500" />
                <span className="text-sm font-medium text-foreground">Exam Mode Active</span>
                <span className="text-xs text-muted-foreground">Questions shuffled randomly</span>
              </div>
            </div>
          )}
        </div>

        {/* Difficulty Tabs */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
          {(["beginner", "intermediate", "advanced"] as const).map((level) => {
            const count = mcqCounts[level]
            const colors = {
              beginner: "badge-beginner",
              intermediate: "badge-intermediate", 
              advanced: "badge-advanced"
            }
            const icons = {
              beginner: <GraduationCap className="h-4 w-4" />,
              intermediate: <Target className="h-4 w-4" />,
              advanced: <Trophy className="h-4 w-4" />
            }
            
            return (
              <button
                key={level}
                onClick={() => setActiveQuizTab(level)}
                className={cn(
                  "flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all",
                  activeQuizTab === level
                    ? "bg-primary text-primary-foreground shadow-lg glow-sm"
                    : colors[level]
                )}
              >
                {icons[level]}
                <span className="capitalize">{level}</span>
                <span className={cn(
                  "px-2 py-0.5 rounded-md text-xs",
                  activeQuizTab === level ? "bg-primary-foreground/20" : "bg-current/10"
                )}>
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        {/* MCQ Grid */}
        <div className="grid gap-5 md:grid-cols-2">
          {filteredMCQs.map((question, index) => (
            <MCQCard key={question.id} question={question} index={index} />
          ))}
        </div>
        
        {filteredMCQs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No questions available for this difficulty level.</p>
          </div>
        )}
      </PremiumSection>
    </div>
  )
}

// Premium Section Component
function PremiumSection({
  icon,
  title,
  subtitle,
  badge,
  badgeColor,
  children,
  fullWidth = false,
}: {
  icon: React.ReactNode
  title: string
  subtitle: string
  badge: string
  badgeColor: "primary" | "emerald" | "blue" | "violet" | "cyan" | "rose" | "purple" | "amber" | "indigo"
  children: React.ReactNode
  fullWidth?: boolean
}) {
  const badgeColors = {
    primary: "bg-primary/10 text-primary border-primary/20",
    emerald: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    blue: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
    violet: "bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20",
    cyan: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20",
    rose: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
    purple: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
    amber: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    indigo: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20",
  }

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={sectionVariants}
      className={cn(!fullWidth && "max-w-4xl mx-auto")}
    >
      {/* Section Header */}
      <div className="flex items-start gap-4 mb-8">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          {icon}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-1">
            <h3 className="text-2xl font-bold text-foreground">{title}</h3>
            <span className={cn("px-2.5 py-1 rounded-lg text-xs font-semibold border", badgeColors[badgeColor])}>
              {badge}
            </span>
          </div>
          <p className="text-muted-foreground">{subtitle}</p>
        </div>
      </div>
      
      {children}
    </motion.section>
  )
}
