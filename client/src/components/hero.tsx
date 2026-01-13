import { ArrowDown, Linkedin, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import headerBg from "@assets/generated_images/minimalist_abstract_geometric_background_in_soft_blue_and_white.png";

export function Hero() {
  const scrollToExperience = () => {
    document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section 
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
    >
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={headerBg} 
          alt="Abstract Background" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
      </div>

      <div className="container relative z-10 px-6 mx-auto text-center md:text-left grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 animate-in slide-in-from-left duration-700 fade-in">
          <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-2">
            HR Professional & Operations Specialist
          </div>
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-foreground leading-tight">
            Hello, I'm <br />
            <span className="text-primary">Vibhuti Minghlani</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-lg leading-relaxed">
            Data-driven HR Graduate with 1.9 years of experience. Specializing in HRIS governance, talent acquisition, and scaling people operations in high-growth environments.
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center md:justify-start pt-4">
            <Button size="lg" className="rounded-full px-8" onClick={() => window.open("mailto:vibhutiminghlani@gmail.com")}>
              <Mail className="mr-2 h-4 w-4" /> Get in Touch
            </Button>
            <Button variant="outline" size="lg" className="rounded-full px-8" onClick={() => window.open("https://linkedin.com", "_blank")}>
              <Linkedin className="mr-2 h-4 w-4" /> LinkedIn
            </Button>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-6 pt-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4" /> +91 8448107298
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4" /> vibhutiminghlani@gmail.com
            </div>
          </div>
        </div>

        {/* Abstract visual or profile placeholder */}
        <div className="hidden md:flex justify-center animate-in slide-in-from-right duration-700 fade-in delay-200">
           <div className="relative w-80 h-80 md:w-96 md:h-96">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl animate-pulse" />
              <div className="absolute inset-4 bg-background/80 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/20 flex items-center justify-center p-8">
                 <div className="text-center space-y-4">
                    <div className="text-5xl font-heading font-bold text-primary">1.9+</div>
                    <div className="text-sm text-muted-foreground uppercase tracking-wider">Years Experience</div>
                    <div className="w-12 h-1 bg-primary/20 mx-auto rounded-full" />
                    <div className="text-5xl font-heading font-bold text-primary">100%</div>
                    <div className="text-sm text-muted-foreground uppercase tracking-wider">Data Accuracy</div>
                 </div>
              </div>
           </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer text-muted-foreground hover:text-primary transition-colors" onClick={scrollToExperience}>
        <ArrowDown size={24} />
      </div>
    </section>
  );
}
