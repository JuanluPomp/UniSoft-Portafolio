"use client"

import { motion } from "framer-motion"
import { CheckCircle, Globe, Award, Bot } from "lucide-react"

const highlights = [
  "Más de 15 páginas web con chatbot IA entregadas",
  "Especialista en restaurantes, clínicas, hoteles y comercios",
  "Chatbots entrenados para cada tipo de negocio",
  "Integración con WhatsApp, redes sociales y CRM",
]

const credentials = [
  {
    icon: Award,
    title: "Ingeniero de Software",
    description: "Formación académica completa + años de experiencia práctica"
  },
  {
    icon: Bot,
    title: "Experto en Chatbots IA",
    description: "Desarrollo de asistentes virtuales para múltiples industrias"
  },
  {
    icon: Globe,
    title: "Alcance Internacional",
    description: "Proyectos en España, Francia, Italia, Alemania y Portugal"
  }
]

export function About() {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square max-w-md mx-auto relative">
              {/* Background decoration */}
              <div className="absolute inset-0 bg-primary/5 rounded-3xl rotate-6" />
              <div className="absolute inset-0 bg-primary/10 rounded-3xl rotate-3" />
              
              {/* Main card */}
              <div className="relative bg-card border border-border rounded-3xl p-8 h-full flex flex-col justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <span className="text-4xl font-bold text-primary">US</span>
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">UniSoft</h3>
                  <p className="text-primary font-medium mb-4">Webs + Chatbots con IA</p>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-sm text-primary">
                    <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                    Disponible para proyectos
                  </div>
                </div>

                {/* Floating badges */}
                <div className="absolute -right-4 top-1/4 bg-card border border-border rounded-xl p-3 shadow-lg">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-primary">15+</p>
                    <p className="text-xs text-muted-foreground">Proyectos</p>
                  </div>
                </div>
                <div className="absolute -left-4 bottom-1/4 bg-card border border-border rounded-xl p-3 shadow-lg">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-primary">5+</p>
                    <p className="text-xs text-muted-foreground">Países</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block text-sm font-medium text-primary mb-4">
              QUIÉN ESTÁ DETRÁS
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Tu página web merece
              <br />
              <span className="text-primary">un chatbot que trabaje por ti.</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Soy ingeniero de software especializado en crear páginas web profesionales 
              con chatbots de inteligencia artificial que atienden, venden y agendan citas 
              mientras tú te enfocas en lo que mejor sabes hacer: tu negocio.
            </p>

            {/* Highlights */}
            <div className="space-y-3 mb-8">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={highlight}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">{highlight}</span>
                </motion.div>
              ))}
            </div>

            {/* Credentials */}
            <div className="grid gap-4">
              {credentials.map((credential, index) => (
                <motion.div
                  key={credential.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <credential.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{credential.title}</h4>
                    <p className="text-sm text-muted-foreground">{credential.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
