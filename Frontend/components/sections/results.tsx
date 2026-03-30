"use client"

import { motion } from "framer-motion"

const stats = [
  { value: "Más", suffix: "", label: "Conversiones con chatbot IA", description: "Visitantes que se convierten en clientes reales" },
  { value: "24", suffix: "/7", label: "Tu web vendiendo sin parar", description: "El chatbot atiende mientras tú descansas" },
  { value: "Menos", suffix: "", label: "Tiempo en consultas repetitivas", description: "El bot responde las preguntas frecuentes por ti" },
  { value: "Varios", suffix: "", label: "Negocios ya potenciados", description: "Restaurantes, clínicas, hoteles y más" },
]

function StatValue({ value, suffix }: { value: string; suffix: string }) {
  return (
    <span className="text-5xl md:text-7xl font-bold text-primary">
      {value}{suffix}
    </span>
  )
}

export function Results() {
  return (
    <section id="resultados" className="py-24 md:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-sm font-medium text-primary mb-4"
          >
            EL IMPACTO DE TU WEB CON IA
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-foreground mb-6"
          >
            Resultados que hablan por sí solos
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Esto es lo que experimentan nuestros clientes cuando combinan una página web profesional
            con un chatbot de inteligencia artificial entrenado para su negocio.
          </motion.p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-8 rounded-2xl bg-card border border-border"
            >
              <StatValue value={stat.value} suffix={stat.suffix} />
              <p className="text-foreground font-semibold mt-4 mb-2">{stat.label}</p>
              <p className="text-sm text-muted-foreground">{stat.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Trust Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 p-8 rounded-2xl bg-card border border-border text-center"
        >
          <p className="text-lg text-muted-foreground mb-4">
            Experiencia comprobada en múltiples industrias
          </p>
          <div className="flex flex-wrap justify-center gap-8 text-foreground font-medium">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full" />
              Restaurantes
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full" />
              Hoteles
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full" />
              Clínicas
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full" />
              Gobierno
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full" />
              Empresas
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
