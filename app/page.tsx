import type { Metadata } from "next"
import Navbar from "@/components/site/Navbar"
import Hero from "@/components/site/Hero"
import Features from "@/components/site/Features"
import Stats from "@/components/site/Stats"
import Pricing from "@/components/site/Pricing"
import Testimonials from "@/components/site/Testimonials"
import Integrations from "@/components/site/Integrations"
import TryFree from "@/components/site/TryFree"
import CustomerStory from "@/components/site/CustomerStory"
import FAQ from "@/components/site/FAQ"
import Footer from "@/components/site/Footer"

export const metadata: Metadata = {
  title: "Beside AI — Helpful answers, every time",
  description: "Create an AI assistant that knows your business and helps visitors find the answers they need.",
}

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <Stats />
      <Pricing />
      <Testimonials />
      <Integrations />
      <TryFree />
      <CustomerStory />
      <FAQ />
      <Footer />
    </main>
  )
}
