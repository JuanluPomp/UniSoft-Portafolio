"use client"

import { useState, useEffect, useCallback } from "react"
import { motion } from "framer-motion"
import { ExternalLink, TrendingUp, Clock, BarChart3, Bot, Globe, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const projects = [
  {
    title: "Mextaste",
    industry: "Restaurante",
    type: "Web + Chatbot IA",
    description: "Página web para taquería mexicana con chatbot que toma reservas, muestra el menú y responde preguntas frecuentes 24/7. Integración directa con WhatsApp.",
    results: [
      { icon: TrendingUp, label: "Reservas via chatbot", value: "+35%" },
      { icon: Clock, label: "Sin atender llamadas", value: "24/7" },
      { icon: Bot, label: "Consultas automáticas", value: "90%" },
    ],
    technologies: ["Next.js", "Chatbot IA", "WhatsApp", "Reservas"],
    images: ["/project_images/Mextaste.png", "/project_images/Mextaste2.png"]
  },
  {
    title: "Zolt MX",
    industry: "E-commerce",
    type: "Web + Chatbot IA",
    description: "Tienda online con chatbot que asiste en la compra, recomienda productos y resuelve dudas de envío y pagos. Soporte multiempresa y multisucursal.",
    results: [
      { icon: TrendingUp, label: "Conversión con IA", value: "+50%" },
      { icon: Bot, label: "Soporte automatizado", value: "80%" },
      { icon: BarChart3, label: "Carritos recuperados", value: "+30%" },
    ],
    technologies: ["React", "Chatbot IA", "Stripe", "CRM"],
    images: ["/project_images/sales_manager.png", "/project_images/company_manager.png"]
  },
  {
    title: "Portal Ciudadano",
    industry: "Gobierno",
    type: "Web + Chatbot IA",
    description: "Portal web gubernamental con chatbot de atención ciudadana que guía en trámites, responde consultas y reduce la carga del call center.",
    results: [
      { icon: TrendingUp, label: "Consultas atendidas", value: "+200%" },
      { icon: Clock, label: "Tiempo de espera", value: "-70%" },
      { icon: Bot, label: "Sin intervención humana", value: "85%" },
    ],
    technologies: ["Angular", "Chatbot IA", "Base de datos", "Seguridad"],
    images: ["/project_images/goberment_project.png", "/project_images/goberment_project2.png"]
  },
  {
    title: "LogiHostel",
    industry: "Hotelería",
    type: "Web + Chatbot IA",
    description: "Página web de hostal con chatbot que gestiona reservas, resuelve dudas sobre habitaciones y servicios, y conecta con Booking y Airbnb.",
    results: [
      { icon: TrendingUp, label: "Reservas directas", value: "+45%" },
      { icon: Bot, label: "Check-in asistido", value: "90%" },
      { icon: Clock, label: "Respuesta inmediata", value: "24/7" },
    ],
    technologies: ["Next.js", "Chatbot IA", "Calendario", "Multicanal"],
    images: ["/project_images/hotel_manager.png", "/project_images/hotel_manager1.png"]
  }
]

function ImageCarousel({ images, alt }: { images: string[]; alt: string }) {
  const [current, setCurrent] = useState(0)

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % images.length)
  }, [images.length])

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length)
  }, [images.length])

  useEffect(() => {
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [next])

  return (
    <div className="relative w-full h-full group/carousel">
      {images.map((src, index) => (
        <Image
          key={src}
          src={src}
          alt={`${alt} - ${index + 1}`}
          fill
          className={`object-cover transition-opacity duration-500 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      ))}

      {/* Navigation arrows */}
      <button
        onClick={prev}
        className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-background/80 border border-border flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-opacity"
      >
        <ChevronLeft className="h-4 w-4 text-foreground" />
      </button>
      <button
        onClick={next}
        className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-background/80 border border-border flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-opacity"
      >
        <ChevronRight className="h-4 w-4 text-foreground" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-2 h-2 rounded-full transition-colors ${
              index === current ? "bg-primary" : "bg-foreground/30"
            }`}
          />
        ))}
      </div>
    </div>
  )
}

export function Projects() {
  return (
    <section id="proyectos" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-sm font-medium text-primary mb-4"
          >
            PORTAFOLIO WEB + CHATBOT IA
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-foreground mb-6"
          >
            Páginas web que trabajan solas
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Cada proyecto es una página web profesional con chatbot de IA integrado.
            Mira cómo han transformado estos negocios.
          </motion.p>
        </div>

        {/* Projects Grid */}
        <div className="space-y-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
            >
              <div className="grid lg:grid-cols-2 gap-8 p-6 md:p-8">
                {/* Content */}
                <div className="flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1 rounded-full bg-primary/10 text-primary">
                      <Globe className="w-3 h-3" />
                      {project.industry}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1 rounded-full bg-secondary text-secondary-foreground">
                      <Bot className="w-3 h-3" />
                      {project.type}
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Results */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {project.results.map((result) => (
                      <div key={result.label} className="text-center p-3 rounded-lg bg-secondary/50">
                        <result.icon className="h-5 w-5 text-primary mx-auto mb-2" />
                        <p className="text-lg font-bold text-primary">{result.value}</p>
                        <p className="text-xs text-muted-foreground">{result.label}</p>
                      </div>
                    ))}
                  </div>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-3 py-1 rounded-full bg-secondary text-secondary-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Visual */}
                <div className="relative aspect-video lg:aspect-auto lg:min-h-[300px] rounded-xl bg-secondary/30 overflow-hidden">
                  <ImageCarousel images={project.images} alt={project.title} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground mb-4">
            ¿Listo para tener tu página web con chatbot IA?
          </p>
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
            Quiero mi Web + Chatbot
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
