"use client"

import { useEffect, useRef, useState } from "react"
import mermaid from "mermaid"

interface MermaidDiagramProps {
  code: string
  title?: string
}

export function MermaidDiagram({ code, title }: MermaidDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: false,
      theme: "neutral",
      securityLevel: "loose",
      fontFamily: "inherit",
    })
  }, [])

  useEffect(() => {
    const renderDiagram = async () => {
      if (!containerRef.current) return

      try {
        setError(null)
        const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`
        const { svg } = await mermaid.render(id, code)
        containerRef.current.innerHTML = svg
      } catch (err) {
        setError("Failed to render diagram")
        console.error("Mermaid rendering error:", err)
      }
    }

    renderDiagram()
  }, [code])

  return (
    <div className="rounded-xl border border-border/50 bg-card/50 p-4 backdrop-blur-sm">
      {title && (
        <h4 className="mb-4 text-center text-sm font-medium text-muted-foreground">
          {title}
        </h4>
      )}
      {error ? (
        <div className="flex items-center justify-center py-8 text-sm text-muted-foreground">
          {error}
        </div>
      ) : (
        <div
          ref={containerRef}
          className="flex items-center justify-center overflow-x-auto [&>svg]:max-w-full"
        />
      )}
    </div>
  )
}
