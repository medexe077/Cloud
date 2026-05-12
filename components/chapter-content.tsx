"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  BookOpen,
  Target,
  AlertTriangle,
  Brain,
  Zap,
  HelpCircle,
  ChevronDown,
  Copy,
  Check,
  Lightbulb,
  FileText,
} from "lucide-react"
import { cn } from "@/lib/utils"
import type { Chapter } from "@/lib/course-data"
import { MermaidDiagram } from "./mermaid-diagram"
import { MCQCard } from "./mcq-card"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

interface ChapterContentProps {
  chapter: Chapter
}

export function ChapterContent({ chapter }: ChapterContentProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)
  const [activeQuizTab, setActiveQuizTab] = useState<"beginner" | "intermediate" | "advanced">("beginner")

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text)
    setCopiedIndex(index)
    setTimeout(() => setCopiedIndex(null), 2000)
  }

  const filteredMCQs = chapter.mcqs.filter((q) => q.difficulty === activeQuizTab)

  return (
    <div className="space-y-12">
      {/* Overview Section */}
      <Section
        icon={<BookOpen className="h-5 w-5" />}
        title="Overview"
        subtitle="The big picture, simplified"
      >
        <div className="prose prose-sm dark:prose-invert max-w-none">
          <div className="whitespace-pre-line text-muted-foreground leading-relaxed">
            {chapter.overview}
          </div>
        </div>
      </Section>

      {/* Key Concepts Section */}
      <Section
        icon={<Target className="h-5 w-5" />}
        title="Key Concepts"
        subtitle="One idea at a time"
      >
        <div className="grid gap-4 md:grid-cols-2">
          {chapter.keyConcepts.map((concept, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="group rounded-xl border border-border/50 bg-card/50 p-5 backdrop-blur-sm transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
            >
              <h4 className="mb-2 font-semibold text-foreground">
                {concept.title}
              </h4>
              <p className="mb-3 text-sm leading-relaxed text-muted-foreground">
                {concept.description}
              </p>
              {concept.analogy && (
                <div className="flex items-start gap-2 rounded-lg bg-amber-500/10 p-3 text-xs">
                  <Lightbulb className="h-4 w-4 shrink-0 text-amber-500" />
                  <span className="text-amber-700 dark:text-amber-300">
                    {concept.analogy}
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Definitions Section */}
      <Section
        icon={<FileText className="h-5 w-5" />}
        title="Important Definitions"
        subtitle="Exam-ready terminology"
      >
        <Accordion type="multiple" className="space-y-2">
          {chapter.definitions.map((def, index) => (
            <AccordionItem
              key={index}
              value={`def-${index}`}
              className="rounded-xl border border-border/50 bg-card/50 px-4 backdrop-blur-sm data-[state=open]:border-primary/30"
            >
              <AccordionTrigger className="py-4 hover:no-underline">
                <span className="text-left font-semibold">{def.term}</span>
              </AccordionTrigger>
              <AccordionContent className="pb-4">
                <div className="space-y-3">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {def.definition}
                  </p>
                  {def.examTip && (
                    <div className="flex items-start gap-2 rounded-lg bg-emerald-500/10 p-3 text-xs">
                      <Check className="h-4 w-4 shrink-0 text-emerald-500" />
                      <span className="text-emerald-700 dark:text-emerald-300">
                        <strong>Exam Tip:</strong> {def.examTip}
                      </span>
                    </div>
                  )}
                  {def.mcqTrap && (
                    <div className="flex items-start gap-2 rounded-lg bg-rose-500/10 p-3 text-xs">
                      <AlertTriangle className="h-4 w-4 shrink-0 text-rose-500" />
                      <span className="text-rose-700 dark:text-rose-300">
                        <strong>MCQ Trap Alert:</strong> {def.mcqTrap}
                      </span>
                    </div>
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Section>

      {/* Diagrams Section */}
      {chapter.diagrams.length > 0 && (
        <Section
          icon={<Target className="h-5 w-5" />}
          title="Visual Diagrams"
          subtitle="Understanding through visuals"
        >
          <div className="grid gap-6 lg:grid-cols-2">
            {chapter.diagrams.map((diagram, index) => (
              <MermaidDiagram
                key={index}
                code={diagram.code}
                title={diagram.title}
              />
            ))}
          </div>
        </Section>
      )}

      {/* Comparison Tables Section */}
      {chapter.comparisonTables.length > 0 && (
        <Section
          icon={<Target className="h-5 w-5" />}
          title="Comparison Tables"
          subtitle="Key distinctions at a glance"
        >
          <div className="space-y-6">
            {chapter.comparisonTables.map((table, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm"
              >
                <div className="border-b border-border/50 bg-primary/5 px-4 py-3">
                  <h4 className="font-semibold">{table.title}</h4>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border/50 bg-muted/30">
                        {table.headers.map((header, i) => (
                          <th
                            key={i}
                            className="px-4 py-3 text-left font-semibold"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {table.rows.map((row, rowIndex) => (
                        <tr
                          key={rowIndex}
                          className="border-b border-border/30 last:border-0"
                        >
                          {row.map((cell, cellIndex) => (
                            <td
                              key={cellIndex}
                              className={cn(
                                "px-4 py-3",
                                cellIndex === 0 && "font-medium"
                              )}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Exam Traps Section */}
      <Section
        icon={<AlertTriangle className="h-5 w-5" />}
        title="Exam Traps"
        subtitle="Don&apos;t fall for these"
      >
        <div className="grid gap-3 md:grid-cols-2">
          {chapter.examTraps.map((trap, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.03 }}
              className="flex items-start gap-3 rounded-lg border border-rose-500/20 bg-rose-500/5 p-4"
            >
              <AlertTriangle className="h-4 w-4 shrink-0 text-rose-500 mt-0.5" />
              <span className="text-sm leading-relaxed text-rose-700 dark:text-rose-300">
                {trap}
              </span>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Memory Tricks Section */}
      <Section
        icon={<Brain className="h-5 w-5" />}
        title="Memory Optimization"
        subtitle="Remember in 5 seconds"
      >
        <div className="grid gap-4 md:grid-cols-2">
          {chapter.memoryTricks.map((trick, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="rounded-xl border border-primary/20 bg-primary/5 p-5"
            >
              <h4 className="mb-2 text-sm font-semibold text-primary">
                {trick.concept}
              </h4>
              <p className="text-sm font-medium text-foreground">
                🧠 {trick.mnemonic}
              </p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Quick Revision Section */}
      <Section
        icon={<Zap className="h-5 w-5" />}
        title="Quick Revision"
        subtitle="5-minute exam recap"
      >
        <div className="rounded-xl border border-border/50 bg-card/50 p-6 backdrop-blur-sm">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Cheat Sheet
            </span>
            <button
              onClick={() =>
                copyToClipboard(chapter.quickRevision.join("\n"), -1)
              }
              className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              {copiedIndex === -1 ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy all
                </>
              )}
            </button>
          </div>
          <ul className="space-y-2">
            {chapter.quickRevision.map((point, index) => (
              <li key={index} className="flex items-start gap-3 text-sm">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                  {index + 1}
                </span>
                <span className="text-muted-foreground">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* MCQ Section */}
      <Section
        icon={<HelpCircle className="h-5 w-5" />}
        title="Practice MCQs"
        subtitle="Test your understanding"
      >
        <div className="mb-6 flex items-center gap-2">
          {(["beginner", "intermediate", "advanced"] as const).map((level) => {
            const count = chapter.mcqs.filter((q) => q.difficulty === level).length
            return (
              <button
                key={level}
                onClick={() => setActiveQuizTab(level)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-all",
                  activeQuizTab === level
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                )}
              >
                {level.charAt(0).toUpperCase() + level.slice(1)} ({count})
              </button>
            )
          })}
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {filteredMCQs.map((question, index) => (
            <MCQCard key={question.id} question={question} index={index} />
          ))}
        </div>
      </Section>
    </div>
  )
}

function Section({
  icon,
  title,
  subtitle,
  children,
}: {
  icon: React.ReactNode
  title: string
  subtitle: string
  children: React.ReactNode
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
    >
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
          {icon}
        </div>
        <div>
          <h3 className="font-semibold">{title}</h3>
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        </div>
      </div>
      {children}
    </motion.section>
  )
}
