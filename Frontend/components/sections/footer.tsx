"use client"

import { motion } from "framer-motion"

const footerLinks = {
  servicios: [
    { label: "Web + Chatbot IA", href: "#soluciones" },
    { label: "Solo Chatbot IA", href: "#soluciones" },
    { label: "Solo Página Web", href: "#soluciones" },
    { label: "Chatbot WhatsApp", href: "#soluciones" },
  ],
  empresa: [
    { label: "Portafolio", href: "#proyectos" },
    { label: "Cómo funciona", href: "#proceso" },
    { label: "Cotización", href: "#contacto" },
  ],
  legal: [
    { label: "Privacidad", href: "#" },
    { label: "Términos", href: "#" },
  ]
}

export function Footer() {
  return (
    <footer className="bg-secondary/50 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">U</span>
              </div>
              <span className="font-bold text-xl text-foreground">UniSoft</span>
            </a>
            <p className="text-sm text-muted-foreground mb-4 max-w-xs">
              Páginas web profesionales con chatbots de IA que venden y atienden 24/7.
            </p>
            <p className="text-xs text-muted-foreground">
              Disponible para proyectos globales
            </p>
          </div>

          {/* Servicios */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Servicios</h4>
            <ul className="space-y-2">
              {footerLinks.servicios.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Empresa */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Empresa</h4>
            <ul className="space-y-2">
              {footerLinks.empresa.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Legal</h4>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} UniSoft. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-sm text-muted-foreground">
              Webs que venden + Chatbots que atienden
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
