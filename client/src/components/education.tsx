import { Badge } from "@/components/ui/badge";
import { GraduationCap, Award, Globe } from "lucide-react";

export function Education() {
  return (
    <section id="education" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20">
          
          {/* Education */}
          <div className="space-y-12">
            <div>
              <h2 className="text-4xl font-serif font-bold text-slate-900 mb-4 tracking-tight">Education</h2>
              <div className="h-1 w-20 bg-slate-900" />
            </div>

            <div className="space-y-8">
              <div className="group">
                <div className="flex justify-between items-start mb-4">
                  <div className="space-y-1">
                    <h3 className="text-2xl font-serif font-bold text-slate-900">Bachelor’s in Business Administration- HR</h3>
                    <p className="text-lg text-slate-600">Netaji Subhas University of Technology, Delhi</p>
                  </div>
                  <div className="text-sm font-bold text-slate-400 uppercase tracking-widest pt-2">2022 – 2025</div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold uppercase tracking-widest text-slate-400">Result:</span>
                  <span className="text-2xl font-serif font-bold text-[#166534]">83.1%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Certifications & Languages */}
          <div className="space-y-12">
            <div>
              <h2 className="text-4xl font-serif font-bold text-slate-900 mb-4 tracking-tight">Certifications</h2>
              <div className="h-1 w-20 bg-slate-900" />
            </div>

            <div className="space-y-10">
              <div className="flex gap-6 items-start group">
                <div className="p-3 bg-slate-50 rounded-xl group-hover:bg-[#dbeafe] transition-colors">
                  <Award className="text-slate-400 group-hover:text-[#1e40af]" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800 mb-1">Associate Professional Human Resources International (aPHRi)</h3>
                  <p className="text-slate-500 font-medium">HRCI — 2025</p>
                </div>
              </div>

              <div className="flex gap-6 items-start group">
                <div className="p-3 bg-slate-50 rounded-xl group-hover:bg-[#f3e8ff] transition-colors">
                  <Award className="text-slate-400 group-hover:text-[#6b21a8]" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800 mb-1">UK Employment Law & Recruitment Diploma</h3>
                  <p className="text-slate-500 font-medium">Udemy — Ongoing</p>
                </div>
              </div>

              <div className="pt-6">
                <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400 mb-6 flex items-center gap-2">
                  <Globe size={16} />
                  Languages
                </h4>
                <div className="flex flex-wrap gap-3">
                  <Badge variant="outline" className="px-5 py-2 rounded-full border-slate-200 text-slate-600 font-medium bg-slate-50">English — Native/Bilingual</Badge>
                  <Badge variant="outline" className="px-5 py-2 rounded-full border-slate-200 text-slate-600 font-medium bg-slate-50">Hindi — Native/Bilingual</Badge>
                  <Badge variant="outline" className="px-5 py-2 rounded-full border-slate-200 text-slate-600 font-medium bg-slate-50">Spanish — Beginner</Badge>
                  <Badge variant="outline" className="px-5 py-2 rounded-full border-slate-200 text-slate-600 font-medium bg-slate-50">Italian — Beginner</Badge>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
