import { ArrowDown, Linkedin, Mail, Phone, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import resumePdf from "@assets/Vibhuti_Minghlani-_HR_Professional_1768332972472.pdf";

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
              <Badge variant="outline" className="rounded-full px-4 md:px-5 py-1.5 md:py-2 uppercase text-[9px] md:text-[10px] tracking-[0.15em] font-bold border-slate-300 text-slate-500 bg-white/50">HRIS IMPLEMENTATION</Badge>
              <Badge variant="outline" className="rounded-full px-4 md:px-5 py-1.5 md:py-2 uppercase text-[9px] md:text-[10px] tracking-[0.15em] font-bold border-slate-300 text-slate-500 bg-white/50">WORKFLOW AUTOMATION</Badge>
              <Badge variant="outline" className="rounded-full px-4 md:px-5 py-1.5 md:py-2 uppercase text-[9px] md:text-[10px] tracking-[0.15em] font-bold border-slate-300 text-slate-500 bg-white/50">PEOPLE SYSTEMS</Badge>
              <Badge variant="outline" className="rounded-full px-4 md:px-5 py-1.5 md:py-2 uppercase text-[9px] md:text-[10px] tracking-[0.15em] font-bold border-slate-300 text-slate-500 bg-white/50">GLOBAL OPERATIONS</Badge>
            </div>

            <p className="text-sm md:text-md text-slate-500 max-w-[580px] leading-relaxed font-light">
              HR Systems Specialist with 1.5+ years of experience as a solo HRIS lead, driving end-to-end digital transformation for a global contingent workforce. Specialised in <span className="font-semibold text-slate-800">HRIS migration, workflow automation, and AI-augmented people operations</span>, building the infrastructure that makes organisations run efficiently at scale.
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

          {/* Info Card */}
          <div className="w-full lg:w-5/12 flex justify-center lg:justify-end animate-in slide-in-from-right duration-700 fade-in delay-200 mt-8 lg:mt-0">
             <div className="bg-white rounded-[2.5rem] shadow-[0_40px_80px_rgba(0,0,0,0.06)] p-8 md:p-12 w-full max-w-[440px] space-y-8 md:space-y-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-full -translate-y-1/2 translate-x-1/2 z-0" />
                
                <div className="flex items-center gap-5 md:gap-7 relative z-10">
                   <div className="w-14 h-14 md:w-[72px] md:h-[72px] rounded-full bg-[#dcfce7] flex items-center justify-center text-[#166534] font-bold text-lg md:text-2xl shrink-0">
                      83%
                   </div>
                   <div>
                      <h3 className="text-lg md:text-xl font-bold text-slate-800 leading-tight mb-1">Academic Excellence</h3>
                      <p className="text-xs md:text-slate-400 font-medium text-slate-500">BBA-HR Graduate</p>
                   </div>
                </div>

                <div className="flex items-center gap-5 md:gap-7 relative z-10">
                   <div className="w-14 h-14 md:w-[72px] md:h-[72px] rounded-full bg-[#dbeafe] flex items-center justify-center text-[#1e40af] font-bold text-lg md:text-2xl shrink-0">
                      1.5y
                   </div>
                   <div>
                      <h3 className="text-lg md:text-xl font-bold text-slate-800 leading-tight mb-1">Solo HRIS Lead</h3>
                      <p className="text-xs md:text-slate-400 font-medium text-slate-500">Global Organisation</p>
                   </div>
                </div>

                <div className="flex items-center gap-5 md:gap-7 relative z-10">
                   <div className="w-14 h-14 md:w-[72px] md:h-[72px] rounded-full bg-[#f3e8ff] flex items-center justify-center text-[#6b21a8] font-bold text-lg md:text-2xl shrink-0">
                      4+
                   </div>
                   <div>
                      <h3 className="text-lg md:text-xl font-bold text-slate-800 leading-tight mb-1">Regions Managed</h3>
                      <p className="text-xs md:text-slate-400 font-medium text-slate-500">US, LATAM, EMEA, APAC</p>
                   </div>
                </div>

             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
