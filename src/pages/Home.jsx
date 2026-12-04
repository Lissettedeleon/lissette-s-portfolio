import React from "react";
import Navbar from "@/components/portfolio/Navbar";
import Hero from "@/components/portfolio/Hero";
import FeaturedProjects from "@/components/portfolio/FeaturedProjects";
import About from "@/components/portfolio/About";
import Contact from "@/components/portfolio/Contact";
import Footer from "@/components/portfolio/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-noir text-cream">
      <Navbar />
      <Hero />
      <main className="mx-auto max-w-6xl space-y-28 px-5 pb-24 sm:px-8 lg:space-y-32">
        <FeaturedProjects />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
