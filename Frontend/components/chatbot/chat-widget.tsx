"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Bot, X, Send, Minimize2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

type Message = {
  id: string
  role: "bot" | "user"
  text: string
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: "1",
    role: "bot",
    text: "Hola, soy el asistente de UniSoft. ¿En que puedo ayudarte hoy?",
  },
  {
    id: "2",
    role: "bot",
    text: "Puedo contarte sobre nuestras paginas web con chatbot IA, precios, tiempos de entrega o cualquier duda que tengas.",
  },
]

const BOT_RESPONSES: Record<string, string> = {
  precio:
    "Nuestros paquetes van desde proyectos basicos hasta soluciones completas con chatbot multicanal. Cada cotizacion es personalizada segun las necesidades de tu negocio. ¿Quieres que te prepare una propuesta?",
  costo:
    "El costo depende del alcance: tipo de negocio, funciones del chatbot, integraciones necesarias. Agenda una llamada rapida y te doy un presupuesto en 24h.",
  tiempo:
    "El tiempo de entrega es de 2 a 3 semanas para una web con chatbot IA completamente funcional. Incluye diseno, desarrollo y entrenamiento del asistente virtual.",
  chatbot:
    "El chatbot se entrena con la informacion de tu negocio: servicios, precios, horarios, preguntas frecuentes. Funciona 24/7 y puede conectarse a WhatsApp, Instagram y tu web al mismo tiempo.",
  web:
    "Desarrollamos paginas web profesionales, rapidas, responsivas y optimizadas para Google. Cada web incluye un chatbot de IA integrado que atiende a tus clientes automaticamente.",
  whatsapp:
    "Si, integramos el chatbot directamente en WhatsApp Business. Tus clientes pueden chatear contigo desde donde ya estan y el bot responde de forma instantanea.",
  ejemplo:
    "Hemos trabajado con restaurantes, hoteles, clinicas y comercios. Cada solucion incluye web profesional + chatbot entrenado para ese negocio especifico. ¿De que giro es tu negocio?",
  default:
    "Gracias por tu mensaje. Para darte una respuesta precisa, te recomiendo llenar el formulario de contacto o escribirnos directamente. ¿Te gusto lo que viste en el portafolio?",
}

function getBotResponse(input: string): string {
  const lower = input.toLowerCase()
  if (lower.includes("precio") || lower.includes("cuanto") || lower.includes("cuesta") || lower.includes("valor"))
    return BOT_RESPONSES.precio
  if (lower.includes("costo")) return BOT_RESPONSES.costo
  if (lower.includes("tiempo") || lower.includes("cuanto tarda") || lower.includes("plazo") || lower.includes("entrega"))
    return BOT_RESPONSES.tiempo
  if (lower.includes("chatbot") || lower.includes("bot") || lower.includes("asistente") || lower.includes("ia") || lower.includes("inteligencia"))
    return BOT_RESPONSES.chatbot
  if (lower.includes("web") || lower.includes("pagina") || lower.includes("pagina") || lower.includes("sitio"))
    return BOT_RESPONSES.web
  if (lower.includes("whatsapp") || lower.includes("instagram") || lower.includes("canal"))
    return BOT_RESPONSES.whatsapp
  if (lower.includes("ejemplo") || lower.includes("caso") || lower.includes("proyecto") || lower.includes("cliente"))
    return BOT_RESPONSES.ejemplo
  return BOT_RESPONSES.default
}

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES)
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [hasNotification, setHasNotification] = useState(true)
  const bottomRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (isOpen) {
      setHasNotification(false)
      setTimeout(() => textareaRef.current?.focus(), 300)
    }
  }, [isOpen])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, isTyping])

  function handleSend() {
    const trimmed = input.trim()
    if (!trimmed) return

    const userMsg: Message = { id: Date.now().toString(), role: "user", text: trimmed }
    setMessages((prev) => [...prev, userMsg])
    setInput("")
    setIsTyping(true)

    setTimeout(() => {
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "bot",
        text: getBotResponse(trimmed),
      }
      setMessages((prev) => [...prev, botMsg])
      setIsTyping(false)
    }, 1200)
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <>
      {/* Chat window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] max-w-sm flex flex-col rounded-2xl overflow-hidden shadow-2xl border border-border bg-card"
            style={{ maxHeight: "min(560px, calc(100vh - 120px))" }}
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3 bg-primary">
              <div className="flex items-center justify-center w-9 h-9 rounded-full bg-primary-foreground/20 shrink-0">
                <Bot className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-primary-foreground text-sm leading-tight">Asistente UniSoft</p>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-green-300 rounded-full" />
                  <span className="text-xs text-primary-foreground/80">En linea ahora</span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg hover:bg-primary-foreground/10 transition-colors text-primary-foreground"
                aria-label="Cerrar chat"
              >
                <Minimize2 className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-background min-h-0">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.role === "bot" && (
                    <div className="flex items-end justify-center w-7 h-7 rounded-full bg-primary/10 shrink-0 mt-auto">
                      <Bot className="w-4 h-4 text-primary mb-1" />
                    </div>
                  )}
                  <div
                    className={`max-w-[78%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      msg.role === "bot"
                        ? "bg-secondary text-foreground rounded-bl-sm"
                        : "bg-primary text-primary-foreground rounded-br-sm"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex gap-2 justify-start">
                  <div className="flex items-end justify-center w-7 h-7 rounded-full bg-primary/10 shrink-0">
                    <Bot className="w-4 h-4 text-primary mb-1" />
                  </div>
                  <div className="bg-secondary px-4 py-3 rounded-2xl rounded-bl-sm flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce [animation-delay:0ms]" />
                    <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce [animation-delay:150ms]" />
                    <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce [animation-delay:300ms]" />
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="px-3 py-3 border-t border-border bg-card flex gap-2 items-end">
              <Textarea
                ref={textareaRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Escribe tu mensaje..."
                rows={1}
                className="flex-1 resize-none min-h-[40px] max-h-[100px] bg-secondary border-border text-sm py-2.5 leading-snug"
              />
              <Button
                size="icon"
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className="shrink-0 h-10 w-10 bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-40"
                aria-label="Enviar mensaje"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating bubble */}
      <motion.button
        onClick={() => setIsOpen((prev) => !prev)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="fixed bottom-5 right-4 sm:right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-primary shadow-lg shadow-primary/30 text-primary-foreground focus:outline-none"
        aria-label={isOpen ? "Cerrar asistente" : "Abrir asistente"}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div key="bot" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <Bot className="w-6 h-6" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Notification dot */}
        {hasNotification && !isOpen && (
          <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 bg-green-400 rounded-full border-2 border-card animate-pulse" />
        )}
      </motion.button>
    </>
  )
}
