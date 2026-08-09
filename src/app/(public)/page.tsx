"use client";
import Navbar from "../../components/(public)/Navbar";
import Hero from "../../components/(public)/Hero";
import Feature from "../../components/(public)/Feature";
import About from "../../components/(public)/About";
import Vision from "../../components/(public)/Vision";
import ProductSection from "../../components/(public)/ProductSection";
import Timeline from "../../components/(public)/Timeline";
import Ulasan from "../../components/(public)/Ulasan";
import CTA from "../../components/(public)/CTA";
import Contact from "../../components/(public)/Contact";
import Footer from "../../components/(public)/Footer";

export default function Home() {
  return (
    <main className="bg-[#FFF9F2] text-[#3E2A1F] overflow-x-hidden">
      <Navbar />

      <Hero />

      <Feature />

      <About />

      <Vision />

      <ProductSection />

      <Timeline />

      <Ulasan />

      <CTA />

      <Contact />

      <Footer />
    </main>
  );
}
