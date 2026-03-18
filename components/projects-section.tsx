"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight, Folder } from "lucide-react"
import { cn } from "@/lib/utils"

const projects = [
  {
    id: 1,
    title: "App de Bienestar",
    description: "Diseño completo de una app móvil enfocada en salud mental y meditación con interfaz minimalista.",
    tags: ["Mobile", "UX/UI", "Health"],
    gradient: "from-violet-500 to-purple-600",
  },
  {
    id: 2,
    title: "Dashboard Fintech",
    description: "Panel de control para gestión financiera con visualizaciones de datos interactivas.",
    tags: ["Dashboard", "Data Viz", "SaaS"],
    gradient: "from-purple-500 to-pink-500",
  },
  {
    id: 3,
    title: "E-commerce Fashion",
    description: "Rediseño de tienda online de moda con enfoque en conversión y experiencia de compra.",
    tags: ["E-commerce", "Web", "Retail"],
    gradient: "from-pink-500 to-rose-500",
  },
  {
    id: 4,
    title: "Landing Page Startup",
    description: "Diseño de landing page para startup de tecnología con animaciones fluidas.",
    tags: ["Web", "Motion", "Startup"],
    gradient: "from-indigo-500 to-violet-500",
  },
  {
    id: 5,
    title: "Sistema de Diseño",
    description: "Creación de design system completo para empresa de software B2B.",
    tags: ["Design System", "Figma", "B2B"],
    gradient: "from-purple-600 to-indigo-600",
  },
  {
    id: 6,
    title: "App de Delivery",
    description: "UX research y diseño de interfaz para aplicación de entregas a domicilio.",
    tags: ["Mobile", "UX Research", "Food"],
    gradient: "from-fuchsia-500 to-purple-500",
  },
]

const categories = ["Todos", "Mobile", "Web", "Dashboard", "UX/UI"]

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState("Todos")
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  const filteredProjects = activeCategory === "Todos"
    ? projects
    : projects.filter(p => p.tags.some(t => t.toLowerCase().includes(activeCategory.toLowerCase())))

  return (
    <section id="proyectos" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="bg-secondary/50 mb-4">
            <Folder className="w-3 h-3 mr-2" />
            Portafolio
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Mis <span className="text-primary">proyectos</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Una selección de mis trabajos más recientes en diseño digital y experiencia de usuario.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-5 py-2 rounded-full text-sm font-medium transition-all duration-300",
                activeCategory === cat
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                  : "bg-secondary/30 text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* All Projects - Large cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <Card
              key={project.id}
              className={cn(
                "group relative overflow-hidden border-0 cursor-pointer transition-all duration-500",
                hoveredId === project.id && "scale-[1.02]"
              )}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className={cn("aspect-[16/10] bg-gradient-to-br p-8 flex flex-col justify-between", project.gradient)}>
                {/* Project number */}
                <span className="text-white/20 text-8xl font-bold self-end">
                  {String(project.id).padStart(2, "0")}
                </span>

                {/* Content */}
                <div className="text-white">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-xs bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                  <p className="text-white/80 text-sm mb-4 max-w-md">{project.description}</p>

                  {/* Link */}
                  <div className={cn(
                    "flex items-center gap-2 text-sm font-medium transition-all duration-300",
                    hoveredId === project.id ? "translate-x-2" : ""
                  )}>
                    Ver proyecto <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
