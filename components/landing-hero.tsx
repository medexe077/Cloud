"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { Cloud, Clock, BookOpen, Target, Sparkles, Zap, Brain, Shield, ArrowRight, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { courseInfo, chapters } from "@/lib/course-data"
import { useRef } from "react"

interface LandingHeroProps {
  onStartLearning: () => void
  onSelectChapter: (id: number) => void
}

const floatingIcons = [
  { icon: Cloud, delay: 0, x: "10%", y: "20%" },
  { icon: Shield, delay: 0.5, x: "85%", y: "15%" },
  { icon: Zap, delay: 1, x: "75%", y: "70%" },
  { icon: Brain, delay: 1.5, x: "15%", y: "75%" },
]

export function LandingHero({ onStartLearning, onSelectChapter }: LandingHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })
  
  const y = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <div ref={containerRef} className="relative min-h-screen overflow-hidden">
      {/* Mesh Background */}
      <div className="absolute inset-0 mesh-bg" />
      
      {/* Animated Gradient Orbs */}
      <motion.div
        className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-primary/20 blur-[120px]"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-primary/10 blur-[100px]"
        animate={{ 
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.4, 0.2]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-accent/10 blur-[150px]"
        animate={{ 
          rotate: [0, 360],
        }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />

      {/* Floating Icons */}
      {floatingIcons.map((item, index) => (
        <motion.div
          key={index}
          className="absolute hidden md:flex items-center justify-center w-12 h-12 rounded-2xl glass glow-sm"
          style={{ left: item.x, top: item.y }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: 0.6,
            scale: 1,
            y: [0, -15, 0],
          }}
          transition={{ 
            opacity: { delay: item.delay, duration: 0.5 },
            scale: { delay: item.delay, duration: 0.5 },
            y: { delay: item.delay + 0.5, duration: 4, repeat: Infinity, ease: "easeInOut" }
          }}
        >
          <item.icon className="h-5 w-5 text-primary/70" />
        </motion.div>
      ))}

      {/* Hero Content */}
      <motion.div 
        style={{ y, opacity }}
        className="relative z-10 mx-auto max-w-5xl px-4 pt-24 pb-16 text-center"
      >
        {/* Premium Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 inline-flex items-center gap-2.5 rounded-full glass px-5 py-2 glow-sm"
        >
          <motion.div
            animate={{ rotate: [0, 15, -15, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Sparkles className="h-4 w-4 text-primary" />
          </motion.div>
          <span className="text-sm font-medium gradient-text">Exam-Oriented Interactive Learning</span>
        </motion.div>

        {/* Main Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6"
        >
          <motion.div 
            className="mb-6 flex items-center justify-center"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
          >
            <div className="relative">
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl glass glow animate-pulse-glow">
                <Cloud className="h-10 w-10 text-primary" />
              </div>
              <motion.div
                className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.5 }}
              >
                <Zap className="h-3 w-3" />
              </motion.div>
            </div>
          </motion.div>
          
          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
            <span className="gradient-text">{courseInfo.title.split(' ')[0]}</span>
            <br />
            <span className="text-foreground">{courseInfo.title.split(' ').slice(1).join(' ')}</span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mb-6 max-w-2xl text-xl text-muted-foreground leading-relaxed"
        >
          {courseInfo.subtitle}
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mx-auto mb-10 max-w-xl text-base text-muted-foreground/80"
        >
          {courseInfo.description}
        </motion.p>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-12 flex flex-wrap items-center justify-center gap-8"
        >
          {[
            { icon: BookOpen, label: `${courseInfo.totalChapters} Chapters`, color: "text-primary" },
            { icon: Clock, label: courseInfo.totalStudyTime, color: "text-primary" },
            { icon: Target, label: "360+ MCQs", color: "text-primary" },
            { icon: Brain, label: "Memory Optimized", color: "text-primary" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="flex items-center gap-2.5 px-4 py-2 rounded-xl glass"
            >
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
              <span className="text-sm font-medium text-foreground">{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            onClick={onStartLearning}
            size="lg"
            className="group relative h-14 rounded-2xl px-8 text-base font-semibold glow overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              Start Learning Journey
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => onSelectChapter(1)}
            className="h-14 rounded-2xl px-8 text-base font-semibold glass border-primary/20 hover:border-primary/40"
          >
            <Play className="h-4 w-4 mr-2" />
            Preview Chapter 1
          </Button>
        </motion.div>

        {/* Author Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-12 flex items-center justify-center gap-2 text-xs text-muted-foreground"
        >
          <span className="h-1 w-1 rounded-full bg-primary/50" />
          <span>Based on course materials by {courseInfo.author}</span>
          <span className="h-1 w-1 rounded-full bg-primary/50" />
          <span>{courseInfo.university}</span>
          <span className="h-1 w-1 rounded-full bg-primary/50" />
          <span>{courseInfo.year}</span>
        </motion.div>
      </motion.div>

      {/* Chapter Preview Section */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12"
        >
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary mb-2">
            Course Roadmap
          </h2>
          <p className="text-3xl font-bold text-foreground mb-4">
            Master Cloud Computing in 6 Chapters
          </p>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Each chapter is designed for deep understanding with visual diagrams, real-world analogies, and exam-focused MCQs
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {chapters.map((chapter, index) => (
            <motion.button
              key={chapter.id}
              onClick={() => onSelectChapter(chapter.id)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-3xl glass p-6 text-left premium-card"
            >
              {/* Hover Gradient */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-primary/5 via-transparent to-transparent" />
              
              {/* Chapter Number Badge */}
              <div className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-sm font-bold text-primary">
                {chapter.id}
              </div>

              {/* Icon */}
              <motion.div 
                className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 text-2xl"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                {chapter.icon}
              </motion.div>

              {/* Content */}
              <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                {chapter.shortTitle}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5 line-clamp-2">
                {chapter.description}
              </p>

              {/* Stats */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Clock className="h-3.5 w-3.5 text-primary/60" />
                  <span>{chapter.estimatedTime}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Target className="h-3.5 w-3.5 text-primary/60" />
                  <span>{chapter.mcqs.length}+ MCQs</span>
                </div>
              </div>

              {/* Arrow indicator */}
              <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                <ArrowRight className="h-5 w-5 text-primary" />
              </div>
            </motion.button>
          ))}
        </div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {[
            { 
              icon: Target, 
              title: "MCQ Focused", 
              desc: "60+ questions per chapter with trap alerts" 
            },
            { 
              icon: Brain, 
              title: "Memory Optimized", 
              desc: "Mnemonics and analogies for retention" 
            },
            { 
              icon: Sparkles, 
              title: "Visual Learning", 
              desc: "Interactive diagrams and flowcharts" 
            },
            { 
              icon: Shield, 
              title: "Exam Ready", 
              desc: "Professor tricks and confusion warnings" 
            },
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="flex flex-col items-center text-center p-6 rounded-2xl glass"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h4 className="font-semibold text-foreground mb-2">{feature.title}</h4>
              <p className="text-sm text-muted-foreground">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
