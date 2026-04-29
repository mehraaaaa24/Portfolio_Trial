import { ArrowDown, Linkedin, Mail, Phone, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function Hero() {
  return (
    <section 
      id="hero"
      className="relative min-h-[100svh] flex items-center pt-20 md:pt-24 pb-12 overflow-hidden bg-[#f0f2f5]"
    >
      {/* Abstract Background Overlay */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
         <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/60 skew-x-12 -translate-y-1/2 translate-x-1/4" />
         <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-white/40 -skew-x-12 translate-y-1/4 -translate-x-1/4" />
      </div>

      <div className="container relative z-10 px-6 md:px-20 mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="w-full lg:w-7/12 space-y-6 md:space-y-8 animate-in slide-in-from-left duration-700 fade-in">
            <Badge variant="secondary" className="bg-[#dcfce7] text-[#166534] border-none px-4 py-1.5 rounded-full font-medium text-xs md:text-sm w-fit">
              HR Systems & Automation Specialist
            </Badge>
            
            <h1 className="text-4xl sm:text-5xl md:text-[87px] font-serif font-bold text-[#1e293b] leading-[1.1] md:leading-[0.9] tracking-tight">
              Vibhuti <br />
              <span className="italic font-normal">Minghlani</span>
            </h1>

            <div className="flex flex-wrap gap-2 md:gap-3 pt-2">
              <Badge variant="outline" className="rounded-full px-4 md:px-5 py-1.5 md:py-2 uppercase text-[9px] md:text-[10px] tracking-[0.15em] font-bold border-slate-300 text-slate-500 bg-white/50">HRIS & DATA GOVERNANCE</Badge>
              <Badge variant="outline" className="rounded-full px-4 md:px-5 py-1.5 md:py-2 uppercase text-[9px] md:text-[10px] tracking-[0.15em] font-bold border-slate-300 text-slate-500 bg-white/50">WORKFLOW AUTOMATION</Badge>
              <Badge variant="outline" className="rounded-full px-4 md:px-5 py-1.5 md:py-2 uppercase text-[9px] md:text-[10px] tracking-[0.15em] font-bold border-slate-300 text-slate-500 bg-white/50">PEOPLE OPERATIONS</Badge>
            </div>

            <p className="text-sm md:text-md text-slate-500 max-w-[580px] leading-relaxed font-light">
              HR Systems specialist who built and ran the entire people function at a US telehealth company spanning 4+ regions and 7 countries, independently. Delivered a full HRIS migration with 100% data integrity, reduced time-to-hire by 40% through AI-augmented recruitment, and managed a contingent workforce of 30-35 people end-to-end. Now focused on HRIS Analyst and People Systems roles where I can use HR logic to automate and improve processes, increasing work efficiency.
            </p>
            
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 md:gap-6 pt-4">
               <Button 
                 size="lg" 
                 className="rounded-full bg-slate-900 hover:bg-slate-800 px-10 text-white h-12 md:h-14 text-sm md:text-base font-medium shadow-xl shadow-slate-200 cursor-pointer w-full sm:w-auto"
                 onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })}
               >
                  View Experience
               </Button>
               <div className="flex gap-4 items-center justify-center sm:justify-start">
                  <a 
                    href="https://www.linkedin.com/in/vibhuti-minghlani-47383a23b/" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="p-3 md:p-3.5 rounded-full bg-white shadow-sm hover:shadow-md transition-all text-slate-600 border border-slate-100"
                  >
                    <Linkedin size={18} className="md:w-5 md:h-5" />
                  </a>
                  <a 
                    href="mailto:vibhutiminghlani@gmail.com" 
                    className="flex items-center gap-2 px-4 md:px-5 py-3 md:py-3.5 rounded-full bg-white shadow-sm hover:shadow-md transition-all text-slate-600 border border-slate-100 text-xs md:text-sm font-medium"
                  >
                    <Mail size={18} className="md:w-5 md:h-5" />
                    <span className="truncate max-w-[150px] sm:max-w-none">vibhutiminghlani@gmail.com</span>
                  </a>
               </div>
            </div>
          </div>

          {/* Info Card - Bento Box Redesign */}
          <div className="w-full lg:w-5/12 grid grid-cols-2 gap-4 animate-in slide-in-from-right duration-700 fade-in delay-200 mt-8 lg:mt-0 lg:pl-12">
             
             {/* Top wide card */}
             <div className="col-span-2 bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm hover:shadow-md transition-all flex items-center gap-6 group">
                <div className="w-16 h-16 rounded-full bg-[#f0fdf4] text-[#166534] flex items-center justify-center text-2xl group-hover:scale-110 transition-transform shrink-0">
                  🔄
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-800 mb-1">1 Migration</div>
                  <div className="text-sm font-bold text-slate-500">BambooHR → Zoho People</div>
                </div>
             </div>

             {/* Bottom left card */}
             <div className="bg-[#0f172a] rounded-[2rem] p-6 lg:p-8 shadow-sm flex flex-col justify-center relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="text-4xl font-bold text-white mb-2 relative z-10 group-hover:scale-105 transition-transform origin-left">83%</div>
                <div className="text-sm font-bold text-slate-300 relative z-10 leading-tight">Academic Score</div>
                <div className="text-xs text-slate-400 mt-1 relative z-10">BBA-HR Graduate</div>
             </div>

             {/* Bottom right card */}
             <div className="bg-white rounded-[2rem] p-6 lg:p-8 border border-slate-100 shadow-sm flex flex-col justify-center group hover:border-[#0d9488]/30 transition-colors">
                <div className="text-4xl font-bold text-[#0d9488] mb-2 group-hover:scale-105 transition-transform origin-left">4+</div>
                <div className="text-sm font-bold text-slate-800 leading-tight">Regions</div>
                <div className="text-xs text-slate-500 mt-1">US, LATAM, EMEA, APAC</div>
             </div>

          </div>
        </div>
      </div>
    </section>
  );
}
