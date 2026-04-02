import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export function FloatingNav() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navItems = [
    { name: "My Story", id: "about" },
    { name: "Experience", id: "experience" },
    { name: "Projects", id: "projects" },
    { name: "Skills", id: "skills" },
    { name: "Contact", id: "contact" }
  ];

  return (
    <div 
      className={cn(
        "fixed bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-[100] transition-all duration-500",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8 pointer-events-none"
      )}
    >
      <div className="bg-[#0a0f1c] text-white px-5 py-3.5 rounded-full shadow-2xl flex items-center gap-1 md:gap-3 text-[11px] sm:text-xs md:text-sm font-medium border border-white/10 max-w-[90vw] overflow-x-auto no-scrollbar">
        {navItems.map((item, index) => (
          <div key={item.name} className="flex items-center shrink-0">
            <button 
              onClick={() => scrollToSection(item.id)}
              className="hover:text-[#0d9488] transition-colors whitespace-nowrap cursor-pointer"
            >
              {item.name}
            </button>
            {index < navItems.length - 1 && (
              <span className="text-white/20 mx-2 md:mx-3">·</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}