import { Badge } from "@/components/ui/badge";
import { GraduationCap, Award, ExternalLink } from "lucide-react";

export function Education() {
  return (
    <section id="education" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-6 md:px-20">
        <div className="mb-12 md:mb-20 text-center max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 mb-4 md:mb-6 tracking-tight">Education & Certifications</h2>
          <p className="text-xs md:text-sm text-slate-500 font-light leading-relaxed">
            Academic foundation backed by professional certifications and continuous learning.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto mb-24">
          {/* Education */}
          <div className="space-y-6">
            <div className="flex items-center gap-4 mb-2 pl-4">
              <div className="p-3 bg-slate-50 rounded-full">
                <GraduationCap className="text-slate-900" size={24} />
              </div>
              <h3 className="text-3xl font-bold font-serif text-slate-900">Education</h3>
            </div>
            
            <div className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-[0_10px_40px_rgba(0,0,0,0.03)] relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-[#0d9488]" />
              <div className="flex justify-between items-start mb-6">
                <div className="space-y-2">
                  <h4 className="text-2xl font-bold text-slate-900 leading-tight">Bachelor’s in Business Administration (HR)</h4>
                  <p className="text-lg text-slate-500 font-light">Netaji Subhas University of Technology</p>
                  <p className="text-sm font-medium text-slate-400 uppercase tracking-widest">Delhi, India • Nov 2022 – May 2025</p>
                </div>
                <Badge variant="secondary" className="bg-[#dcfce7] text-[#0d9488] border-none px-3 py-1 text-base font-bold rounded-lg">83.1%</Badge>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-6">
            <div className="flex items-center gap-4 mb-2 pl-4">
              <div className="p-3 bg-slate-50 rounded-full">
                <Award className="text-slate-900" size={24} />
              </div>
              <h3 className="text-3xl font-bold font-serif text-slate-900">Certifications</h3>
            </div>
            
            <div className="space-y-4">
              <a href="https://www.coursera.org/account/accomplishments/professional-cert/certificate/5ITXZNNYIP8U" target="_blank" rel="noopener noreferrer" className="block bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-[0_10px_40px_rgba(0,0,0,0.03)] hover:border-[#0d9488]/30 transition-colors group">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-1 leading-tight group-hover:text-[#0d9488] transition-colors">Associate Professional in Human Resources (aPHR)</h4>
                    <p className="text-slate-400 font-medium">HRCI • Feb 2026</p>
                  </div>
                  <ExternalLink size={20} className="text-slate-300 group-hover:text-[#0d9488] transition-colors shrink-0 mt-1" />
                </div>
              </a>
              <a href="https://www.coursera.org/account/accomplishments/specialization/EKH3SXZ9FA41" target="_blank" rel="noopener noreferrer" className="block bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-[0_10px_40px_rgba(0,0,0,0.03)] hover:border-[#0d9488]/30 transition-colors group">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-1 leading-tight group-hover:text-[#0d9488] transition-colors">IBM Generative AI for HR Professionals</h4>
                    <p className="text-slate-400 font-medium">IBM • Feb 2026</p>
                  </div>
                  <ExternalLink size={20} className="text-slate-300 group-hover:text-[#0d9488] transition-colors shrink-0 mt-1" />
                </div>
              </a>
              <a href="https://www.coursera.org/account/accomplishments/records/ZRRWT8WFLCFZ" target="_blank" rel="noopener noreferrer" className="block bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-[0_10px_40px_rgba(0,0,0,0.03)] hover:border-[#0d9488]/30 transition-colors group">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-1 leading-tight group-hover:text-[#0d9488] transition-colors">Workday HCM</h4>
                    <p className="text-slate-400 font-medium">Coursera • March 2026</p>
                  </div>
                  <ExternalLink size={20} className="text-slate-300 group-hover:text-[#0d9488] transition-colors shrink-0 mt-1" />
                </div>
              </a>
              <a href="https://ude.my/UC-e8dcbb60-095a-4a0b-bca5-ded17ab357c0" target="_blank" rel="noopener noreferrer" className="block bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-[0_10px_40px_rgba(0,0,0,0.03)] hover:border-[#0d9488]/30 transition-colors group">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-1 leading-tight group-hover:text-[#0d9488] transition-colors">UK Employment Law & Recruitment Diploma</h4>
                    <p className="text-slate-400 font-medium">Udemy • Mar 2026</p>
                  </div>
                  <ExternalLink size={20} className="text-slate-300 group-hover:text-[#0d9488] transition-colors shrink-0 mt-1" />
                </div>
              </a>
              <a href="https://wpstaging.measuredcollective.com/certificate-gdpr-foundations/?studentName=VmliaHV0aSBNaW5naGxhbmk%3D&date=MjAyNi0wMy0xMFQyMDo0NTo0Mi42NjVa" target="_blank" rel="noopener noreferrer" className="block bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-[0_10px_40px_rgba(0,0,0,0.03)] hover:border-[#0d9488]/30 transition-colors group">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-1 leading-tight group-hover:text-[#0d9488] transition-colors">GDPR & Data Protection</h4>
                    <p className="text-slate-400 font-medium">Measured Collective • Mar 2026</p>
                  </div>
                  <ExternalLink size={20} className="text-slate-300 group-hover:text-[#0d9488] transition-colors shrink-0 mt-1" />
                </div>
              </a>
              <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-[0_10px_40px_rgba(0,0,0,0.03)]">
                <h4 className="text-xl font-bold text-slate-900 mb-1 leading-tight">UK Employment Law</h4>
                <p className="text-slate-400 font-medium">ACAS E-Learning • Mar 2026</p>
              </div>
            </div>
          </div>
        </div>

        {/* Languages */}
        <div className="text-center">
          <h3 className="text-2xl font-bold font-serif text-slate-900 mb-8">Languages</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {["English (Native/Bilingual)", "Hindi (Native/Bilingual)", "Spanish (Beginner)", "Italian (Beginner)"].map(lang => (
              <Badge key={lang} variant="outline" className="px-8 py-3 rounded-full border-slate-100 text-slate-600 font-medium text-base bg-white shadow-sm">
                {lang}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
