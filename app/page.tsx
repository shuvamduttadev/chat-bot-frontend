"use client"
import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import Features from "@/components/site/Features";
import Stats from "@/components/site/Stats";
import Pricing from "@/components/site/Pricing";
import Testimonials from "@/components/site/Testimonials";
import Integrations from "@/components/site/Integrations";
import TryFree from "@/components/site/TryFree";
import CustomerStory from "@/components/site/CustomerStory";
import FAQ from "@/components/site/FAQ";
import Footer from "@/components/site/Footer";
import { useEffect } from "react";

export default function Index() {
  useEffect(() => {
    document.title = "Slottr — Smarter scheduling for modern teams";
    const meta = document.querySelector('meta[name="description"]') || (() => {
      const m = document.createElement("meta");
      m.setAttribute("name", "description");
      document.head.appendChild(m);
      return m;
    })();
    meta.setAttribute("content", "Slottr is a fully customizable scheduling platform for individuals, teams, and modern companies. Get started free.");
  }, []);

  return (
    <main className="min-h-screen">
      <Navbar />
      <h1 className="sr-only">Slottr — Smarter scheduling for modern teams</h1>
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
  );
};
