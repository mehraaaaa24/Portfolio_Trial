import { Mail, Phone, MapPin, FileText } from "lucide-react";
import resumePdf from "@assets/Vibhuti_Minghlani-_HR_Professional_1768332972472.pdf";

export function Contact() {
  return (
    <section id="contact" className="py-32 bg-[#0f172a] text-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-24">
          <h2 className="text-6xl font-serif font-bold mb-8 leading-tight">Let's Connect</h2>
          <p className="text-xl text-slate-400 font-light leading-relaxed">
            I am open to relocation and new opportunities. Feel free to reach out to discuss how I can contribute to your team.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-[1400px] mx-auto mb-20">
          <div className="bg-white/[0.03] rounded-[2.5rem] p-12 border border-white/[0.05] text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-white/[0.05] flex items-center justify-center mb-8">
              <Mail size={28} className="text-white" />
            </div>
            <div className="text-slate-500 uppercase tracking-widest text-xs font-bold mb-4">EMAIL</div>
            <div className="text-xl font-bold">vibhutiminghlani@gmail.com</div>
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
            <div className="text-xl font-bold">Delhi, India</div>
            <div className="text-slate-400 text-sm mt-1">(Open to Relocation)</div>
          </div>
        </div>

        {/* Resume PDF Section */}
        <div className="max-w-4xl mx-auto text-center pt-10">
          <h3 className="text-3xl font-serif font-bold mb-8 tracking-tight text-white">Resume</h3>
          <div className="bg-white/5 rounded-[2.5rem] p-4 border border-white/10 overflow-hidden shadow-2xl">
            <iframe 
              src={`${resumePdf}#toolbar=0&navpanes=0&scrollbar=0`} 
              className="w-full h-[800px] rounded-[1.5rem]"
              title="Vibhuti Minghlani Resume"
            />
          </div>
          <div className="mt-8">
            <a 
              href={resumePdf} 
              download="Vibhuti_Minghlani_Resume.pdf"
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-[#0f172a] rounded-full font-bold hover:bg-slate-200 transition-colors"
            >
              <FileText size={20} />
              Download PDF Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const handleResumeClick = () => {
    window.print();
  };

  return (
    <footer className="py-12 bg-[#0a0f1c] border-t border-white/5">
       <div className="container mx-auto px-6">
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
