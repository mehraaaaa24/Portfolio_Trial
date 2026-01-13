import { ArrowDown, Linkedin, Mail, Phone, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import headerBg from "@assets/generated_images/minimalist_abstract_geometric_background_in_soft_blue_and_white.png";

export function Hero() {
  return (
    <section 
      id="hero"
      className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-[#f0f2f5]"
    >
      {/* Abstract Background Overlay */}
      <div className="absolute inset-0 z-0 opacity-40">
         <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/40 skew-x-12 -translate-y-1/2 translate-x-1/4" />
         <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-white/30 -skew-x-12 translate-y-1/4 -translate-x-1/4" />
      </div>

      <div className="container relative z-10 px-6 mx-auto grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-8 animate-in slide-in-from-left duration-700 fade-in">
          <Badge variant="secondary" className="bg-[#dcfce7] text-[#166534] border-none px-4 py-1.5 rounded-full font-medium">
            HR Professional & People Operations Specialist
          </Badge>
          
          <h1 className="text-7xl md:text-8xl font-serif font-bold text-[#1e293b] leading-[1.1]">
            Vibhuti <br />
            <span className="italic">Minghlani</span>
          </h1>

          <div className="flex flex-wrap gap-3 pt-2">
            <Badge variant="outline" className="rounded-full px-4 py-1 uppercase text-[10px] tracking-widest font-bold border-slate-300">International Recruitment</Badge>
            <Badge variant="outline" className="rounded-full px-4 py-1 uppercase text-[10px] tracking-widest font-bold border-slate-300">Global Compliance</Badge>
            <Badge variant="outline" className="rounded-full px-4 py-1 uppercase text-[10px] tracking-widest font-bold border-slate-300">Fast Learner</Badge>
            <Badge variant="outline" className="rounded-full px-4 py-1 uppercase text-[10px] tracking-widest font-bold border-slate-300">People Operations</Badge>
          </div>

          <p className="text-xl text-slate-600 max-w-xl leading-relaxed font-light">
            Data-driven HR Graduate with 1.9+ years of experience in high-growth environments. Specialized in <span className="font-semibold text-slate-800">International Recruitment and Global Operations</span>, leveraging HRIS analytics to solve complex people challenges while ensuring 100% compliance.
          </p>
          
          <div className="flex items-center gap-6 pt-4">
             <Button size="lg" className="rounded-full bg-slate-900 hover:bg-slate-800 px-8 text-white h-14">
                View Experience
             </Button>
             <div className="flex gap-4">
                <a href="#" className="p-3 rounded-full bg-white shadow-sm hover:shadow-md transition-shadow text-slate-600"><Linkedin size={20} /></a>
                <a href="mailto:vibhutiminghlani@gmail.com" className="p-3 rounded-full bg-white shadow-sm hover:shadow-md transition-shadow text-slate-600"><Mail size={20} /></a>
             </div>
          </div>
        </div>

        {/* Info Card - Match image design */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end animate-in slide-in-from-right duration-700 fade-in delay-200">
           <div className="bg-white rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] p-10 w-full max-w-md space-y-10">
              
              <div className="flex items-center gap-6">
                 <div className="w-16 h-16 rounded-full bg-[#dcfce7] flex items-center justify-center text-[#166534] font-bold text-xl">
                    83%
                 </div>
                 <div>
                    <h3 className="text-lg font-bold text-slate-800">Academic Excellence</h3>
                    <p className="text-slate-500">BBA-HR Graduate</p>
                 </div>
              </div>

              <div className="flex items-center gap-6">
                 <div className="w-16 h-16 rounded-full bg-[#dbeafe] flex items-center justify-center text-[#1e40af] font-bold text-xl">
                    1.9y
                 </div>
                 <div>
                    <h3 className="text-lg font-bold text-slate-800">Professional Experience</h3>
                    <p className="text-slate-500">High-growth environments</p>
                 </div>
              </div>

              <div className="flex items-center gap-6">
                 <div className="w-16 h-16 rounded-full bg-[#f3e8ff] flex items-center justify-center text-[#6b21a8] font-bold text-xl">
                    4+
                 </div>
                 <div>
                    <h3 className="text-lg font-bold text-slate-800">Global Reach</h3>
                    <p className="text-slate-500">Regions Managed</p>
                 </div>
              </div>

           </div>
        </div>
      </div>
    </section>
  );
}
