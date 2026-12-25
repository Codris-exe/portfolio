import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Journey from "@/components/Journey";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";
import BackgroundMusic from "@/components/BackgroundMusic";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)]">
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Journey />
        <Projects />
      </main>
      <Footer />
      <BackgroundMusic />
    </div>
  );
}
