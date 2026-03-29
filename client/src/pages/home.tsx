import { NavBar } from "@/components/nav-bar";
import { Hero } from "@/components/hero";
import { Experience } from "@/components/experience";
import { Skills } from "@/components/skills";
import { Education } from "@/components/education";
import { Contact, Footer } from "@/components/contact";
import { Projects } from "@/components/projects";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary/20 selection:text-primary">
      <NavBar />
      <main>
        <Hero />
        
        {/* About Section added as requested */}
        <section id="about" className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-6 md:px-20">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 mb-6 tracking-tight">About</h2>
              <p className="text-slate-600 leading-relaxed font-light text-lg">
                I'm a People Operations professional who started in HR administration and moved toward systems and process design. My day-to-day has covered the full employee lifecycle: onboarding, offboarding, contracts, HRIS data governance, and recruitment administration across multiple regions. The part I keep returning to is the infrastructure layer: how workflows are built, where manual processes can be removed, and what the data is actually telling you. I have been building automation workflows and analytics projects outside of work to close the gap between where I am and where I want to be. I'm aiming to relocate to London to work with teams where that kind of thinking is expected, not unusual.
              </p>
            </div>
          </div>
        </section>

        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
