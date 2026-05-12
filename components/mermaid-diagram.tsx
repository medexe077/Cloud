"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import mermaid from "mermaid"
import { ZoomIn, ZoomOut, Maximize2, X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface MermaidDiagramProps {
  code: string
  title?: string
}

export function MermaidDiagram({ code, title }: MermaidDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [svg, setSvg] = useState<string>("")
  const [isLoading, setIsLoading] = useState(true)
  const [scale, setScale] = useState(1)
  const [isFullscreen, setIsFullscreen] = useState(false)

  useEffect(() => {
    const renderDiagram = async () => {
      try {
        setIsLoading(true)
        
        const isDark = document.documentElement.classList.contains("dark")
        
        mermaid.initialize({
          startOnLoad: false,
          theme: isDark ? "dark" : "default",
          themeVariables: isDark ? {
            primaryColor: "#818cf8",
            primaryTextColor: "#f1f5f9",
            primaryBorderColor: "#6366f1",
            lineColor: "#6366f1",
            secondaryColor: "#334155",
            tertiaryColor: "#1e293b",
            background: "#0f172a",
            mainBkg: "#1e293b",
            nodeBorder: "#6366f1",
            clusterBkg: "#1e293b",
            clusterBorder: "#334155",
            titleColor: "#f1f5f9",
            edgeLabelBackground: "#1e293b",
            nodeTextColor: "#f1f5f9",
          } : {
            primaryColor: "#818cf8",
            primaryTextColor: "#1e293b",
            primaryBorderColor: "#6366f1",
            lineColor: "#6366f1",
            secondaryColor: "#e2e8f0",
            tertiaryColor: "#f1f5f9",
            background: "#ffffff",
            mainBkg: "#f8fafc",
            nodeBorder: "#6366f1",
            clusterBkg: "#f1f5f9",
            clusterBorder: "#e2e8f0",
            titleColor: "#1e293b",
            edgeLabelBackground: "#ffffff",
            nodeTextColor: "#1e293b",
          },
          flowchart: {
            curve: "basis",
            padding: 20,
          },
          securityLevel: "loose",
        })

        const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`
        const { svg: renderedSvg } = await mermaid.render(id, code)
        setSvg(renderedSvg)
      } catch (error) {
        console.error("[v0] Mermaid render error:", error)
        setSvg("")
      } finally {
        setIsLoading(false)
      }
    }

    renderDiagram()

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === "class") {
          renderDiagram()
        }
      })
    })

    observer.observe(document.documentElement, { attributes: true })

    return () => observer.disconnect()
  }, [code])

  const handleZoomIn = () => setScale((s) => Math.min(s + 0.25, 2))
  const handleZoomOut = () => setScale((s) => Math.max(s - 0.25, 0.5))
  const handleFullscreen = () => setIsFullscreen(!isFullscreen)

  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        className="group relative overflow-hidden rounded-2xl glass"
      >
        {title && (
          <div className="flex items-center justify-between border-b border-border/50 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent px-5 py-4">
            <h4 className="font-bold text-foreground">{title}</h4>
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleZoomOut}>
                <ZoomOut className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleZoomIn}>
                <ZoomIn className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleFullscreen}>
                <Maximize2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        <div ref={containerRef} className="relative overflow-auto p-6" style={{ minHeight: "200px" }}>
          {isLoading ? (
            <div className="flex items-center justify-center h-48">
              <div className="flex flex-col items-center gap-3">
                <div className="h-8 w-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
                <span className="text-sm text-muted-foreground">Rendering diagram...</span>
              </div>
            </div>
          ) : svg ? (
            <div
              className="flex items-center justify-center transition-transform duration-300 [&>svg]:max-w-full"
              style={{ transform: `scale(${scale})`, transformOrigin: "center center" }}
              dangerouslySetInnerHTML={{ __html: svg }}
            />
          ) : (
            <div className="flex items-center justify-center h-48 text-sm text-muted-foreground">
              Failed to render diagram
            </div>
          )}
        </div>
      </motion.div>

      {isFullscreen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-sm p-8"
          onClick={handleFullscreen}
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="relative max-w-full max-h-full overflow-auto rounded-3xl glass p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {title && <h4 className="font-bold text-foreground mb-6 text-xl">{title}</h4>}
            <div className="flex items-center justify-center [&>svg]:max-w-full" dangerouslySetInnerHTML={{ __html: svg }} />
            <Button variant="outline" size="icon" className="absolute top-4 right-4" onClick={handleFullscreen}>
              <X className="h-4 w-4" />
            </Button>
          </motion.div>
        </motion.div>
      )}
    </>
  )
}
