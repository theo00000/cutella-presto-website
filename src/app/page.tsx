"use client";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Feature from "../components/Feature";
import About from "../components/About";
import Vision from "../components/Vision";
import ProductSection from "../components/ProductSection";
import Testimonial from "../components/Testimonial";
import Timeline from "../components/Timeline";
import CTA from "../components/CTA";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import FloatingWA from "../components/FloatingWA";

export default function Home() {
  return (
    <main className="bg-[#FFF9F2] text-[#3E2A1F] overflow-x-hidden">
      <Navbar />

      <Hero />

      <Feature />

      <About />

      <Vision />

      <ProductSection />

      <Testimonial />

      <Timeline />

      <CTA />

      <Contact />

      <Footer />

      <FloatingWA />
    </main>
  );
}
