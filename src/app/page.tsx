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

import { getProducts } from "@/lib/product-service";

export const dynamic = "force-dynamic";

export default async function Home() {
  const products = await getProducts();

  const uiProducts = products.map((p) => ({
    id: p.id,
    name: p.name,
    description: p.description,

    price250: `Rp${p.price250.toLocaleString("id-ID")}`,

    price500: p.price500
      ? `Rp${p.price500.toLocaleString("id-ID")}`
      : null,

    bestSeller: p.best_seller,

    badge: p.badge,

    flavor: p.flavor,

    photo: p.photo,

    tokpedLink: p.tokped_link,
  }));

  return (
    <main className="bg-[#FFF9F2] text-[#3E2A1F] overflow-x-hidden">
      <Navbar />

      <Hero />

      <Feature />

      <About />

      <Vision />

      <ProductSection products={uiProducts} />

      <Testimonial />

      <Timeline />

      <CTA />

      <Contact />

      <Footer />

      <FloatingWA />
    </main>
  );
}
