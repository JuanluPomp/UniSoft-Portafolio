"use client"

import { motion } from "framer-motion"
import { Search, Palette, Code, Bot, Rocket } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Conocemos tu negocio",
    description: "Entendemos qué vendes, quiénes son tus clientes, qué preguntas te hacen siempre y qué quieres automatizar. Definimos el alcance de tu web y chatbot.",
    duration: "Llamada de 30 min"
  },
  {
    number: "02",
    icon: Palette,
    title: "Diseñamos tu web",
    description: "Creamos el diseño visual de tu página: estructura, colores, secciones y llamados a la acción. Tú apruebas antes de construir.",
    duration: "3-5 días"
  },
  {
    number: "03",
    icon: Code,
    title: "Desarrollamos",
    description: "Construimos tu página web profesional, optimizada para móviles y lista para posicionar en Google. Ves avances en tiempo real.",
    duration: "1-2 semanas"
  },
  {
    number: "04",
    icon: Bot,
    title: "Entrenamos tu chatbot",
    description: "Configuramos el chatbot con la información de tu negocio: servicios, precios, horarios, preguntas frecuentes. Lo conectamos a WhatsApp si lo necesitas.",
    duration: "3-5 días"
  },
  {
    number: "05",
    icon: Rocket,
    title: "Lanzamos y optimizamos",
    description: "Tu web sale al aire con el chatbot funcionando 24/7. Te capacitamos para ver las conversaciones y ajustamos según los resultados.",
    duration: "Soporte continuo"
  }
]

export function Process() {
  return (
    <section id="proceso" className="py-24 md:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-sm font-medium text-primary mb-4"
          >
            CÓMO FUNCIONA
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-foreground mb-6"
          >
            Tu web con chatbot en 5 pasos
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Un proceso simple y transparente. En menos de 3 semanas tienes tu página web 
            profesional con chatbot de IA funcionando.
          </motion.p>
        </div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px hidden md:block" />

          <div className="space-y-12">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative grid md:grid-cols-2 gap-8 items-center ${
                  index % 2 === 1 ? "md:direction-rtl" : ""
                }`}
              >
                {/* Content */}
                <div className={`${index % 2 === 1 ? "md:order-2 md:text-left" : "md:text-right"}`}>
                  <div className={`bg-card p-6 rounded-2xl border border-border ${index % 2 === 1 ? "" : "md:ml-auto md:mr-8"} max-w-md`}>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                        <step.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <span className="text-xs font-medium text-primary">{step.duration}</span>
                        <h3 className="text-xl font-bold text-foreground">{step.title}</h3>
                      </div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Number Circle */}
                <div className={`absolute left-0 md:left-1/2 md:-translate-x-1/2 hidden md:flex`}>
                  <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
                    {step.number}
                  </div>
                </div>

                {/* Spacer for alignment */}
                <div className={`${index % 2 === 1 ? "md:order-1" : ""}`} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
