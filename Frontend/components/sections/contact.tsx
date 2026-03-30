"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail, Phone, MapPin, Calendar, ArrowRight, CheckCircle } from "lucide-react"

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "contacto@unisoft.dev",
    href: "mailto:contacto@unisoft.dev"
  },
  {
    icon: Phone,
    label: "Teléfono",
    value: "+34 XXX XXX XXX",
    href: "tel:+34XXXXXXXXX"
  },
  {
    icon: MapPin,
    label: "Ubicación",
    value: "Disponible remoto - Europa",
    href: "#"
  }
]

const benefits = [
  "Cotización sin costo para tu web + chatbot",
  "Demo personalizada de cómo funcionaría tu chatbot",
  "Sin compromiso ni letra pequeña",
  "Respuesta en menos de 24 horas"
]

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  return (
    <section id="contacto" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-sm font-medium text-primary mb-4"
          >
            SOLICITA TU COTIZACIÓN
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-foreground mb-6"
          >
            Tu web con chatbot IA te espera
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Cuéntame sobre tu negocio y te envío una cotización personalizada para 
            tu página web profesional con chatbot de inteligencia artificial.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card border border-border rounded-2xl p-6 md:p-8"
          >
            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">¡Mensaje enviado!</h3>
                <p className="text-muted-foreground">
                  Te contactaré en menos de 24 horas para agendar tu diagnóstico gratuito.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Nombre</label>
                    <Input 
                      placeholder="Tu nombre" 
                      required 
                      className="bg-secondary border-border"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Email</label>
                    <Input 
                      type="email" 
                      placeholder="tu@email.com" 
                      required 
                      className="bg-secondary border-border"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Empresa / Negocio</label>
                    <Input 
                      placeholder="Nombre de tu negocio" 
                      className="bg-secondary border-border"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Industria</label>
                    <Select>
                      <SelectTrigger className="bg-secondary border-border">
                        <SelectValue placeholder="Selecciona tu industria" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="restaurante">Restaurante</SelectItem>
                        <SelectItem value="hotel">Hotel / Hospedaje</SelectItem>
                        <SelectItem value="clinica">Clínica / Salud</SelectItem>
                        <SelectItem value="retail">Retail / Comercio</SelectItem>
                        <SelectItem value="servicios">Servicios Profesionales</SelectItem>
                        <SelectItem value="otro">Otro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">¿Qué necesitas?</label>
                  <Select>
                    <SelectTrigger className="bg-secondary border-border">
                      <SelectValue placeholder="Selecciona lo que buscas" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="web-chatbot">Página web + Chatbot IA (paquete completo)</SelectItem>
                      <SelectItem value="solo-chatbot">Solo chatbot IA para mi web actual</SelectItem>
                      <SelectItem value="solo-web">Solo página web profesional</SelectItem>
                      <SelectItem value="whatsapp">Chatbot para WhatsApp</SelectItem>
                      <SelectItem value="cotizacion">Quiero una cotización personalizada</SelectItem>
                      <SelectItem value="otro">Otro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Cuéntame más sobre tu situación</label>
                  <Textarea 
                    placeholder="Describe brevemente qué problema quieres resolver o qué resultado buscas..."
                    rows={4}
                    className="bg-secondary border-border resize-none"
                  />
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Enviando..." : "Solicitar Cotización Gratis"}
                  {!isSubmitting && <ArrowRight className="ml-2 h-4 w-4" />}
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  Tiempo de respuesta promedio: menos de 24 horas
                </p>
              </form>
            )}
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Benefits */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="text-xl font-bold text-foreground mb-4">
                ¿Qué obtienes al contactarme?
              </h3>
              <div className="space-y-3">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              {contactInfo.map((info) => (
                <a
                  key={info.label}
                  href={info.href}
                  className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <info.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{info.label}</p>
                    <p className="font-medium text-foreground">{info.value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* CTA Card */}
            <div className="bg-primary/10 border border-primary/30 rounded-2xl p-6 text-center">
              <Calendar className="h-8 w-8 text-primary mx-auto mb-4" />
              <h4 className="text-lg font-bold text-foreground mb-2">
                ¿Prefieres una videollamada?
              </h4>
              <p className="text-sm text-muted-foreground mb-4">
                Agenda una consulta gratuita de 30 minutos para discutir tu proyecto en detalle.
              </p>
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                Agendar Llamada
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
