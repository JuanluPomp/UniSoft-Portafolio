import { Navbar } from "@/components/sections/navbar"
import { Hero } from "@/components/sections/hero"
import { Solutions } from "@/components/sections/solutions"
import { Results } from "@/components/sections/results"
import { Projects } from "@/components/sections/projects"
import { Process } from "@/components/sections/process"
import { About } from "@/components/sections/about"
import { Contact } from "@/components/sections/contact"
import { Footer } from "@/components/sections/footer"
import { ChatWidget } from "@/components/chatbot/chat-widget"

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <Solutions />
      <Results />
      <Projects />
      <Process />
      <About />
      <Contact />
      <Footer />
      <ChatWidget />
    </main>
  )
}
