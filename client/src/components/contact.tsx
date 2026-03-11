import { Mail, Phone, MapPin, FileText } from "lucide-react";
import resumePdf from "@assets/Vibhuti_Minghlani-_HR_Professional_1768332972472.pdf";

export function Contact() {
  return (
    <section id="contact" className="py-20 md:py-32 bg-[#0f172a] text-white">
      <div className="container mx-auto px-6 md:px-20">
        <div className="max-w-4xl mx-auto text-center mb-16 md:mb-24">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 md:mb-8 leading-tight">Let's Connect</h2>
          <p className="text-sm md:text-md text-slate-400 font-light leading-relaxed max-w-2xl mx-auto">
            I'm currently based in Delhi and actively exploring HRIS Systems and People Operations opportunities in London. Open to roles offering Skilled Worker Visa sponsorship.
          </p>
        </div>
        
        {/* Contact Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-[1400px] mx-auto mb-10">
          <div className="bg-white/[0.03] rounded-[2.5rem] p-8 lg:p-12 border border-white/[0.05] text-center flex flex-col items-center min-w-0">
            <div className="w-16 h-16 rounded-full bg-white/[0.05] flex items-center justify-center mb-8">
              <Mail size={28} className="text-white" />
            </div>
            <div className="text-slate-500 uppercase tracking-widest text-xs font-bold mb-4">EMAIL</div>
            <div className="text-lg font-bold break-all px-2">vibhutiminghlani@gmail.com</div>
          </div>

          <div className="bg-white/[0.03] rounded-[2.5rem] p-12 border border-white/[0.05] text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-white/[0.05] flex items-center justify-center mb-8">
              <Phone size={28} className="text-white" />
            </div>
            <div className="text-slate-500 uppercase tracking-widest text-xs font-bold mb-4">PHONE</div>
            <div className="text-xl font-bold">+91 8448107298</div>
          </div>

          <div className="bg-white/[0.03] rounded-[2.5rem] p-12 border border-white/[0.05] text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-white/[0.05] flex items-center justify-center mb-8">
              <MapPin size={28} className="text-white" />
            </div>
            <div className="text-slate-500 uppercase tracking-widest text-xs font-bold mb-4">LOCATION</div>
            <div className="text-xl font-bold">London</div>
            <div className="text-slate-400 text-sm mt-1">(Relocating from Delhi)</div>
          </div>
        </div>

        {/* Removed Resume Download Section as it's now handled by the global Resume buttons */}
      </div>
    </section>
  );
}

export function Footer() {
  const handleResumeClick = () => {
    const link = document.createElement('a');
    link.href = resumePdf;
    link.download = 'Vibhuti_Minghlani_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <footer className="py-12 bg-[#0a0f1c] border-t border-white/5">
       <div className="container mx-auto px-6 md:px-20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-slate-400 text-sm font-medium tracking-wide">
              © 2026 Vibhuti Minghlani. All rights reserved.
            </div>
            <div className="flex gap-12 text-sm font-bold uppercase tracking-widest text-slate-400">
               <a 
                 href="https://www.linkedin.com/in/vibhuti-minghlani-47383a23b/" 
                 target="_blank" 
                 rel="noopener noreferrer" 
                 className="hover:text-white transition-colors"
               >
                 LinkedIn
               </a>
               <button onClick={handleResumeClick} className="hover:text-white transition-colors cursor-pointer bg-transparent border-none p-0 font-bold uppercase tracking-widest">Resume</button>
            </div>
          </div>
       </div>
    </footer>
  )
}
