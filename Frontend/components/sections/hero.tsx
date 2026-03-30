"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Bot, TrendingUp, Clock, BarChart3, Globe, MessageSquare } from "lucide-react"
import { motion } from "framer-motion"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-secondary/20" />
      
      {/* Animated grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />
      
      {/* Glow effect */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px]" />
      
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-8"
        >
          <Globe className="w-4 h-4 text-primary" />
          <span className="text-sm text-primary font-medium">Páginas Web + Chatbot IA</span>
          <Bot className="w-4 h-4 text-primary" />
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance mb-6"
        >
          <span className="text-foreground">Lleva tu negocio al siguiente nivel con una</span>
          <br />
          <span className="text-primary">página web + IA</span>
          <span className="text-foreground"></span>
          <br />
          <span className="text-foreground"> </span>
          <span className="text-primary"></span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 text-pretty"
        >
          Creamos experiencias digitales con IA integradas para captar más prospectos,
          automatizar respuestas y mejorar la eficiencia de tu negocio.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Button size="lg" className="text-base px-8 h-12 bg-primary text-primary-foreground hover:bg-primary/90">
            Quiero una demo para mi negocio
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button size="lg" variant="outline" className="text-base px-8 h-12 border-border hover:bg-secondary">
            Ver casos y resultados
          </Button>
        </motion.div>

        {/* Value Props */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
        >
          <div className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border">
            <div className="p-3 rounded-lg bg-primary/10">
              <Globe className="h-6 w-6 text-primary" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-foreground">Web Profesional</p>
              <p className="text-sm text-muted-foreground">Diseño que convierte visitas en clientes</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border">
            <div className="p-3 rounded-lg bg-primary/10">
              <Bot className="h-6 w-6 text-primary" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-foreground">Chatbot IA 24/7</p>
              <p className="text-sm text-muted-foreground">Atiende, vende y agenda sin parar</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border">
            <div className="p-3 rounded-lg bg-primary/10">
              <TrendingUp className="h-6 w-6 text-primary" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-foreground">Resultados Medibles</p>
              <p className="text-sm text-muted-foreground">Más conversiones, menos costos</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
          <span className="text-xs uppercase tracking-widest">Descubre más</span>
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-1">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1.5 h-3 bg-primary rounded-full"
            />
          </div>
        </div>
      </motion.div>
    </section>
  )
}
