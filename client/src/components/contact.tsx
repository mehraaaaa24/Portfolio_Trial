import { Button } from "@/components/ui/button";
import { Mail, Phone, Linkedin, MapPin, Download } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-32 bg-slate-900 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-white/[0.02] -skew-x-12 translate-x-1/4 pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <h2 className="text-5xl md:text-7xl font-serif font-bold mb-8 leading-tight">Let's work <br /><span className="italic font-normal text-slate-400">together.</span></h2>
          <p className="text-xl text-slate-400 mb-16 max-w-xl font-light leading-relaxed">
            I'm always looking for new challenges and opportunities to make a difference in people operations. Reach out and let's start a conversation.
          </p>
          
          <div className="grid md:grid-cols-2 gap-12 mb-20">
            <div className="space-y-8">
              <a href="mailto:vibhutiminghlani@gmail.com" className="group block">
                <div className="text-slate-500 uppercase tracking-widest text-xs font-bold mb-2">Email</div>
                <div className="text-2xl font-medium border-b border-white/10 pb-4 group-hover:border-white transition-colors">vibhutiminghlani@gmail.com</div>
              </a>
              <div className="group block">
                <div className="text-slate-500 uppercase tracking-widest text-xs font-bold mb-2">Phone</div>
                <div className="text-2xl font-medium border-b border-white/10 pb-4 transition-colors">+91 8448107298</div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="group block">
                <div className="text-slate-500 uppercase tracking-widest text-xs font-bold mb-2">Location</div>
                <div className="text-2xl font-medium border-b border-white/10 pb-4 transition-colors">Delhi, India (Open to Relocation)</div>
              </div>
              <a href="#" className="group block">
                <div className="text-slate-500 uppercase tracking-widest text-xs font-bold mb-2">Social</div>
                <div className="text-2xl font-medium border-b border-white/10 pb-4 group-hover:border-white transition-colors">LinkedIn Profile</div>
              </a>
            </div>
          </div>

          <Button 
            size="lg" 
            className="rounded-full bg-white text-slate-900 hover:bg-slate-200 h-16 px-12 text-lg font-bold"
            onClick={() => window.alert("Resume download")}
          >
            <Download className="mr-3 h-5 w-5" /> Download My Resume
          </Button>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="py-12 bg-slate-950 border-t border-white/5">
       <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-2xl font-serif font-bold text-white">VM.</div>
          <div className="text-slate-500 text-sm font-medium tracking-wide">
            © {new Date().getFullYear()} Vibhuti Minghlani — Human Resources Professional.
          </div>
          <div className="flex gap-8 text-sm font-bold uppercase tracking-widest text-slate-400">
             <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
             <a href="mailto:vibhutiminghlani@gmail.com" className="hover:text-white transition-colors">Email</a>
          </div>
       </div>
    </footer>
  )
}
