"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { MapPin, Download, Briefcase, GraduationCap, Heart, Coffee } from "lucide-react"
import { cn } from "@/lib/utils"

const experiences = [
  {
    title: "Representante Estudiantil",
    company: "Eafit",
    period: "Julio de 2024 - Actualmente",
    description: "Represento a la comunidad de estudiantes del pregrado en diseño interactivo y soy responsable de atender las necesidades de los estudiantes. Participo en capacitaciones sobre atención en primeros auxilios psicológicos dentro de la universidad y contribuyo en la toma de decisiones relacionadas con la carrera."
  },
  {
    title: "Semillero de Investigación con impacto social",
    company: "Eafit - Fundación Waima",
    period: "2022 - Actualmente",
    description: "Represento a la comunidad de estudiantes del pregrado en diseño interactivo y soy responsable de atender las necesidades de los estudiantes. Participo en capacitaciones sobre atención en primeros auxilios psicológicos dentro de la universidad y contribuyo en la toma de decisiones relacionadas con la carrera."
  },
  {
    title: "Atención al cliente",
    company: "TENNIS",
    period: "Diciembre 2024",
    description: "Trabajé en las instalaciones de Tennis como asesor de ventas. Acompañamiento constante en el área de probadores, optimizando el tiempo de decisión del cliente."
  },
]

const skills = [
  { category: "Diseño", items: ["UI Design", "UX Research", "Design Systems", "Branding", "Motion Design"] },
  { category: "Herramientas", items: ["Figma",   "Adobe CC", "Blender", "After Effects"] }
]

const stats = [ 
  { number: "10+", label: "Proyectos" },
  { number: "8+", label: "Clientes" },
]

export function AboutSection() {
  const [activeTab, setActiveTab] = useState<"experiencia" | "habilidades">("experiencia")

  return (
    <section id="sobre-mi" className="py-24 px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />
      
      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Left column - Profile */}
          <div className="lg:w-2/5 space-y-6">
            {/* Profile card */}
            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl bg-gradient-to-br from-primary/20 via-secondary to-accent/20 p-1">
                <div className="w-full h-full rounded-3xl bg-card overflow-hidden relative">
                  <Image
                    src="/Sofia.jpg"
                    alt="Sofia"
                    fill
                    className="object-cover object-top"
                    priority
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                    <h3 className="text-2xl font-bold text-white mb-1">Sofia</h3>
                    <p className="text-primary font-medium mb-2">Diseñadora Interactiva</p>
                    <div className="flex items-center gap-2 text-white/80 text-sm">
                      <MapPin className="w-4 h-4" />
                      <span>Colombia</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium shadow-lg shadow-primary/30">
                Disponible
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat) => (
                <Card key={stat.label} className="bg-card/50 backdrop-blur-sm border-border">
                  <CardContent className="p-4 text-center">
                    <span className="text-2xl font-bold text-primary">{stat.number}</span>
                    <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Download CV */}
            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-full py-6" asChild>
              <a href="https://drive.google.com/file/d/1Xj7hI9clxHTV0vWHjvUBZsO0oKtMBma4/view?usp=drive_link" target="_blank" rel="noopener noreferrer">
                <Download className="w-4 h-4 mr-2" />
                Descargar CV
              </a>
            </Button>
          </div>

          {/* Right column - Content */}
          <div className="lg:w-3/5 space-y-8">
            {/* Title */}
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Sobre <span className="text-primary">mí</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Soy una creativa y diseñadora interactiva con experiencia profesional en: Automatización del hogar, Diseño de experiencia de usuario UX/UI, Diseño de interacción, Diseño gráfico, Ilustración digital, Diseño web, Edición audiovisual, Fotografía.
              </p>
            </div>

            {/* Fun facts */}
            <div className="flex flex-wrap gap-3">
              <Badge variant="secondary" className="bg-secondary/50 px-4 py-2 text-sm">
                <Coffee className="w-4 h-4 mr-2" />
                Amante del café
              </Badge>
              <Badge variant="secondary" className="bg-secondary/50 px-4 py-2 text-sm">
                <Heart className="w-4 h-4 mr-2" />
                Minimalismo
              </Badge>
              <Badge variant="secondary" className="bg-secondary/50 px-4 py-2 text-sm">
                <GraduationCap className="w-4 h-4 mr-2" />
                Siempre aprendiendo
              </Badge>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 p-1 bg-secondary/30 rounded-full w-fit">
              <button
                onClick={() => setActiveTab("experiencia")}
                className={cn(
                  "px-6 py-2 rounded-full text-sm font-medium transition-all duration-300",
                  activeTab === "experiencia"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Briefcase className="w-4 h-4 inline mr-2" />
                Experiencia
              </button>
              <button
                onClick={() => setActiveTab("habilidades")}
                className={cn(
                  "px-6 py-2 rounded-full text-sm font-medium transition-all duration-300",
                  activeTab === "habilidades"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                Habilidades
              </button>
            </div>

            {/* Tab content */}
            <div className="min-h-[300px]">
              {activeTab === "experiencia" ? (
                <div className="space-y-4">
                  {experiences.map((exp, index) => (
                    <Card 
                      key={index} 
                      className="bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300 group"
                    >
                      <CardContent className="p-5">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="font-semibold group-hover:text-primary transition-colors">
                              {exp.title}
                            </h4>
                            <p className="text-primary text-sm">{exp.company}</p>
                          </div>
                          <span className="text-xs text-muted-foreground bg-secondary/50 px-3 py-1 rounded-full">
                            {exp.period}
                          </span>
                        </div>
                        <p className="text-muted-foreground text-sm">{exp.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="space-y-6">
                  {skills.map((skill) => (
                    <div key={skill.category}>
                      <h4 className="font-semibold mb-3 text-sm text-muted-foreground uppercase tracking-wider">
                        {skill.category}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {skill.items.map((item) => (
                          <Badge
                            key={item}
                            variant="outline"
                            className="border-border hover:border-primary hover:text-primary px-4 py-2 transition-all duration-300 cursor-default"
                          >
                            {item}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
