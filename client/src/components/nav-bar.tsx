import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Menu, X, Download, FileText } from "lucide-react";
import resumePdf from "@assets/Vibhuti_Minghlani-_HR_Professional_1768332972472.pdf";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function NavBar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location, setLocation] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    if (id === "projects") {
      setLocation("/projects");
      setIsMobileMenuOpen(false);
      window.scrollTo(0, 0);
      return;
    }

    if (location !== "/") {
      setLocation("/");
      setTimeout(() => {
        const targetId = id === "about" ? "hero" : id;
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
      setIsMobileMenuOpen(false);
      return;
    }

    const targetId = id === "about" ? "hero" : id;
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Experience", id: "experience" },
    { name: "Projects", id: "projects" },
    { name: "Education", id: "education" },
    { name: "Contact", id: "contact" },
  ];

  const handleResumeClick = () => {
    const link = document.createElement('a');
    link.href = resumePdf;
    link.download = 'Vibhuti_Minghlani_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleEmailClick = () => {
    window.location.href = "mailto:vibhutiminghlani@gmail.com";
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/80 backdrop-blur-md py-4"
          : "bg-transparent py-8"
      )}
    >
      <div className="container mx-auto px-6 md:px-20 flex items-center justify-between">
        <div 
          className="text-xl font-serif font-bold text-slate-900 cursor-pointer"
          onClick={() => scrollToSection("hero")}
        >
          VM.
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollToSection(link.id)}
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
            >
              {link.name}
            </button>
          ))}
          <Button 
            className="rounded-full bg-slate-900 text-white hover:bg-slate-800 h-11 px-6 flex items-center gap-2 cursor-pointer"
            onClick={handleResumeClick}
          >
            <Download size={16} />
            Resume
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-slate-900 p-2"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b md:hidden p-6 flex flex-col space-y-4 shadow-xl animate-in slide-in-from-top-5">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollToSection(link.id)}
              className="text-left text-lg font-medium text-slate-900 py-2 border-b border-slate-100 last:border-0"
            >
              {link.name}
            </button>
          ))}
          <Button className="w-full rounded-full h-14 bg-slate-900 mt-4">
            Download Resume
          </Button>
        </div>
      )}
    </nav>
  );
}
