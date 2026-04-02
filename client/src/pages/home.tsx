import { NavBar } from "@/components/nav-bar";
import { Hero } from "@/components/hero";
import { MyStory } from "@/components/my-story";
import { Experience } from "@/components/experience";
import { Skills } from "@/components/skills";
import { Education } from "@/components/education";
import { Contact, Footer } from "@/components/contact";
import { Projects } from "@/components/projects";
import { FloatingNav } from "@/components/floating-nav";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary/20 selection:text-primary">
      <NavBar />
      <FloatingNav />
      <main>
        <Hero />
        <MyStory />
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
