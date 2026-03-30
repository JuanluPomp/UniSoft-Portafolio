"use client"

import { motion } from "framer-motion"
import { Bot, Globe, Brush, MessageSquare, Calendar, Zap } from "lucide-react"

const solutions = [
  {
    icon: Globe,
    title: "Página Web Profesional",
    description: "Diseño moderno y optimizado para convertir visitantes en clientes. Rápida, responsiva y lista para posicionar en Google.",
    benefit: "Tu negocio visible 24/7 en internet",
    category: "Web"
  },
  {
    icon: Bot,
    title: "Chatbot con IA Integrado",
    description: "Asistente virtual entrenado con la información de tu negocio. Responde preguntas, califica leads y cierra ventas automáticamente.",
    benefit: "+40% en conversiones",
    category: "IA"
  },
  {
    icon: Calendar,
    title: "Agenda de Citas Automática",
    description: "El chatbot agenda citas directamente en tu calendario, confirmando horarios disponibles sin intervención humana.",
    benefit: "0 llamadas para agendar",
    category: "Automatización"
  },
  {
    icon: MessageSquare,
    title: "Atención Multicanal",
    description: "Conecta tu chatbot a WhatsApp, Facebook Messenger e Instagram. Un solo cerebro atendiendo todos tus canales.",
    benefit: "Respuesta instantánea 24/7",
    category: "IA"
  },
  {
    icon: Brush,
    title: "Diseño a Tu Medida",
    description: "Identidad visual única que refleja tu marca. Colores, tipografías y estilo alineados con tu negocio.",
    benefit: "Marca profesional que genera confianza",
    category: "Web"
  },
  {
    icon: Zap,
    title: "Integraciones de Negocio",
    description: "Conectamos tu web con CRM, pasarelas de pago, sistemas de inventario y las herramientas que ya usas.",
    benefit: "Todo conectado, todo automatizado",
    category: "Automatización"
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
}

export function Solutions() {
  return (
    <section id="soluciones" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-sm font-medium text-primary mb-4"
          >
            QUÉ INCLUYE TU SOLUCIÓN
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-foreground mb-6"
          >
            Web + Chatbot IA = Negocio que no para
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Tu página web profesional con un chatbot inteligente que atiende, vende y 
            agenda citas mientras tú te enfocas en hacer crecer tu negocio.
          </motion.p>
        </div>

        {/* Solutions Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {solutions.map((solution) => (
            <motion.div
              key={solution.title}
              variants={itemVariants}
              className="group relative p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
            >
              {/* Category Badge */}
              <span className="absolute top-4 right-4 text-xs font-medium px-2 py-1 rounded-full bg-primary/10 text-primary">
                {solution.category}
              </span>

              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <solution.icon className="h-6 w-6 text-primary" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {solution.title}
              </h3>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                {solution.description}
              </p>

              {/* Benefit */}
              <div className="pt-4 border-t border-border">
                <span className="text-sm font-medium text-primary">
                  {solution.benefit}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
