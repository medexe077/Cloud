"use client"

import { motion } from "framer-motion"
import { Cloud, Clock, BookOpen, Target, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { courseInfo, chapters } from "@/lib/course-data"

interface LandingHeroProps {
  onStartLearning: () => void
}

export function LandingHero({ onStartLearning }: LandingHeroProps) {
  return (
    <div className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
      <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-4 py-20 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm"
        >
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="text-primary">Exam-Oriented Learning</span>
        </motion.div>

        {/* Main Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-6"
        >
          <div className="mb-4 flex items-center justify-center gap-3">
            <Cloud className="h-12 w-12 text-primary" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            {courseInfo.title}
          </h1>
          <p className="mt-4 text-xl text-muted-foreground">
            {courseInfo.subtitle}
          </p>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mx-auto mb-8 max-w-2xl text-muted-foreground"
        >
          {courseInfo.description}
        </motion.p>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-10 flex flex-wrap items-center justify-center gap-6"
        >
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <BookOpen className="h-4 w-4 text-primary" />
            <span>{courseInfo.totalChapters} Chapters</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4 text-primary" />
            <span>{courseInfo.totalStudyTime}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Target className="h-4 w-4 text-primary" />
            <span>MCQ Ready</span>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Button
            onClick={onStartLearning}
            size="lg"
            className="rounded-full px-8"
          >
            Start Learning
            <span className="ml-2">→</span>
          </Button>
        </motion.div>

        {/* Author info */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-8 text-xs text-muted-foreground"
        >
          Based on course materials by {courseInfo.author} • {courseInfo.university} • {courseInfo.year}
        </motion.p>
      </div>

      {/* Chapter Preview Cards */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mx-auto max-w-6xl px-4 pb-16"
      >
        <h2 className="mb-6 text-center text-sm font-medium text-muted-foreground">
          Course Overview
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {chapters.map((chapter, index) => (
            <motion.button
              key={chapter.id}
              onClick={onStartLearning}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card/50 p-6 text-left backdrop-blur-sm transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-xl transition-transform group-hover:scale-110">
                  {chapter.icon}
                </span>
                <div>
                  <span className="text-xs text-muted-foreground">
                    Chapter {chapter.id}
                  </span>
                  <h3 className="font-semibold">{chapter.shortTitle}</h3>
                </div>
              </div>
              <p className="mb-4 line-clamp-2 text-sm text-muted-foreground">
                {chapter.description}
              </p>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {chapter.estimatedTime}
                </span>
                <span className="flex items-center gap-1">
                  <Target className="h-3.5 w-3.5" />
                  {chapter.mcqs.length} MCQs
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
