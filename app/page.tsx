import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Values } from "@/components/values"
import { Story } from "@/components/story"
import { Philosophy } from "@/components/philosophy"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Values />
      <Story />
      <Philosophy />
      <Contact />
      <Footer />
    </main>
  )
}
