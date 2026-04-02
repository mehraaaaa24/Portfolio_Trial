import { Mail, Phone, MapPin, FileText, Copy, Check } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [emailCopied, setEmailCopied] = useState(false);
  const [phoneCopied, setPhoneCopied] = useState(false);

  const copyToClipboard = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 1500);
    } else {
      setPhoneCopied(true);
      setTimeout(() => setPhoneCopied(false), 1500);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-[#0f172a] text-white relative">
      <div className="container mx-auto px-6 md:px-20">
        <div className="max-w-4xl mx-auto text-center mb-16 md:mb-24">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 md:mb-8 leading-tight">Let's Connect</h2>
          <p className="text-sm md:text-md text-slate-400 font-light leading-relaxed max-w-2xl mx-auto">
            Currently based in Delhi. Actively exploring HRIS Analyst, People Operations, and HR Systems roles in London-based tech, finance and professional services firms with visa sponsorship. 
          </p>
        </div>
        
        {/* Contact Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-[1400px] mx-auto mb-10">
          <div className="bg-white/[0.03] rounded-[2.5rem] p-8 lg:p-12 border border-white/[0.05] text-center flex flex-col items-center min-w-0 relative">
            <div className="w-16 h-16 rounded-full bg-white/[0.05] flex items-center justify-center mb-8">
              <Mail size={28} className="text-white" />
            </div>
            <div className="text-slate-500 uppercase tracking-widest text-xs font-bold mb-4">EMAIL</div>
            <div className="text-lg font-bold px-2 flex items-center justify-center gap-2 relative w-full">
              <span className="truncate max-w-[200px] sm:max-w-none">vibhutiminghlani@gmail.com</span>
              <button 
                onClick={() => copyToClipboard("vibhutiminghlani@gmail.com", "email")}
                className="text-slate-400 hover:text-white transition-colors shrink-0 p-1 cursor-pointer"
                aria-label="Copy email"
              >
                {emailCopied ? <Check size={16} className="text-[#10b981]" /> : <Copy size={16} />}
              </button>
              {emailCopied && (
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#10b981] text-white text-xs font-bold px-2 py-1 rounded shadow-lg animate-in fade-in zoom-in duration-200">
                  Copied! ✓
                </div>
              )}
            </div>
          </div>

          <div className="bg-white/[0.03] rounded-[2.5rem] p-12 border border-white/[0.05] text-center flex flex-col items-center relative">
            <div className="w-16 h-16 rounded-full bg-white/[0.05] flex items-center justify-center mb-8">
              <Phone size={28} className="text-white" />
            </div>
            <div className="text-slate-500 uppercase tracking-widest text-xs font-bold mb-4">PHONE</div>
            <div className="text-xl font-bold flex items-center justify-center gap-2 relative w-full">
              +91 8448107298
              <button 
                onClick={() => copyToClipboard("+91 8448107298", "phone")}
                className="text-slate-400 hover:text-white transition-colors shrink-0 p-1 cursor-pointer"
                aria-label="Copy phone"
              >
                {phoneCopied ? <Check size={16} className="text-[#10b981]" /> : <Copy size={16} />}
              </button>
              {phoneCopied && (
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#10b981] text-white text-xs font-bold px-2 py-1 rounded shadow-lg animate-in fade-in zoom-in duration-200">
                  Copied! ✓
                </div>
              )}
            </div>
          </div>

          <div className="bg-white/[0.03] rounded-[2.5rem] p-12 border border-white/[0.05] text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-white/[0.05] flex items-center justify-center mb-8">
              <MapPin size={28} className="text-white" />
            </div>
            <div className="text-slate-500 uppercase tracking-widest text-xs font-bold mb-4">LOCATION</div>
            <div className="text-xl font-bold">Delhi</div>
            <div className="text-slate-400 text-sm mt-1">(Open to Relocation)</div>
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
    link.href = "/Vibhuti_Minghlani_Resume.pdf";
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
