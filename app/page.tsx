import About from "@/components/about";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import Hero from "@/components/hero";
import Journey from "@/components/journey";
import Navbar from "@/components/navbar";
import PortfolioShell from "@/components/portfolio-shell";
import Projects from "@/components/projects";
import Skills from "@/components/skills";

export default function Home() {
  return (
    <PortfolioShell>
      <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
        <Navbar />

        <Hero />

        <About />

        <Skills />

        <Projects />

        <Journey />

        <Contact />

        <Footer />
      </main>
    </PortfolioShell>
  );
}