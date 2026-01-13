import { Button } from "@/components/ui/button";
import { Mail, Phone, Linkedin, MapPin, Download } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-3xl md:text-5xl font-heading font-bold">Ready to scale your team?</h2>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            I am currently open to new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 pt-8">
            <a href="mailto:vibhutiminghlani@gmail.com" className="group flex flex-col items-center p-6 bg-white/10 rounded-2xl hover:bg-white/20 transition-colors backdrop-blur-sm border border-white/10">
              <div className="p-3 bg-white/20 rounded-full mb-4 group-hover:scale-110 transition-transform">
                <Mail size={24} />
              </div>
              <div className="font-medium mb-1">Email Me</div>
              <div className="text-sm opacity-80">vibhutiminghlani@gmail.com</div>
            </a>

            <div className="flex flex-col items-center p-6 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/10">
              <div className="p-3 bg-white/20 rounded-full mb-4">
                <Phone size={24} />
              </div>
              <div className="font-medium mb-1">Call Me</div>
              <div className="text-sm opacity-80">+91 8448107298</div>
            </div>

            <div className="flex flex-col items-center p-6 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/10">
              <div className="p-3 bg-white/20 rounded-full mb-4">
                <MapPin size={24} />
              </div>
              <div className="font-medium mb-1">Location</div>
              <div className="text-sm opacity-80">Delhi, India (Open to Relocation)</div>
            </div>
          </div>

          <div className="pt-12 flex flex-col md:flex-row gap-4 justify-center">
             <Button 
               size="lg" 
               variant="secondary" 
               className="font-bold text-primary hover:bg-white"
               onClick={() => window.alert("Resume download would happen here.")}
             >
               <Download className="mr-2 h-4 w-4" /> Download Resume
             </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="py-8 bg-background border-t border-border">
       <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <div>© {new Date().getFullYear()} Vibhuti Minghlani. All rights reserved.</div>
          <div className="flex gap-6">
             <a href="#" className="hover:text-primary transition-colors">LinkedIn</a>
             <a href="#" className="hover:text-primary transition-colors">Email</a>
          </div>
       </div>
    </footer>
  )
}
