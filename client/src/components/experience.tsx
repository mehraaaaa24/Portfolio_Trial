import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Briefcase, MapPin } from "lucide-react";

const experiences = [
  {
    title: "Human Resources Officer",
    company: "GABA Telepsychiatry",
    location: "Remote",
    period: "Nov 2024 – Present",
    description: [
      "Owned end-to-end people operations for international employees, managing onboarding and offboarding, documentation, and employee record governance, while hiring across 4+ regions.",
      "Ensured 100% data accuracy and audit-readiness within BambooHR and ZohoRecruit, managing international documentation and Right to Work governance to support strategic MI reporting.",
      "Led HRIS Data Governance initiatives across multiple platforms, increasing reporting efficiency by 30%.",
      "Leveraged Generative AI tools to streamline the drafting of employment contracts, update letters, and internal policy documentation.",
      "Executed full-cycle recruitment administration, offer process coordination, negotiation support, and compliance screening.",
      "Advised line managers on critical employee lifecycle processes and policy queries, supporting employee relations and embedding high-performance practices."
    ]
  },
  {
    title: "Management Intern",
    company: "Rancho Labs",
    location: "Delhi, India",
    period: "Feb 2024 – Apr 2024",
    description: [
      "Contributed to office experience initiatives, assisting in the organisation of internal events and social programs to enhance workplace culture.",
      "Supported internal people-related projects and employer branding efforts, resulting in a 10% improvement in lead generation.",
      "Assisted with operational execution of people-related initiatives, contributing to scalable internal processes."
    ]
  },
  {
    title: "HR and Admin Intern",
    company: "The Investor Co.",
    location: "Delhi, India",
    period: "Apr 2023 – Jul 2023",
    description: [
      "Engineered a payroll database to streamline compensation tracking & data accuracy for 70+ personnel.",
      "Led the People Operations cycle, auditing employment contracts to ensure 100% audit readiness.",
      "Managed onboarding operations for 70+ interns, supporting cross-functional initiatives combining HR operations, communications, and process coordination in a fast-moving startup environment.",
      "Delivered high-volume HR administration, preparing employment contracts, offer letters, and verification documentation while ensuring compliance and confidentiality."
    ]
  },
  {
    title: "Human Resources Intern",
    company: "BasketHunt Pvt. Ltd.",
    location: "Remote",
    period: "Nov 2022 – Feb 2023",
    description: [
      "Built a strong foundation in HR operations and employee lifecycle support, achieving rapid progression to Subject Matter Expert within 30 days.",
      "Supervised a team of 30+ interns, acting as a mentor and first point of contact for resolving internal administrative issues.",
      "Managed employee and candidate casework through a ticket-based HR system (Freshdesk), delivering timely, accurate, and professional resolutions."
    ]
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-24 bg-[#f8fafc]">
      <div className="container mx-auto px-6">
        <div className="mb-20">
          <h2 className="text-4xl font-serif font-bold text-slate-900 mb-4 tracking-tight">Experience</h2>
          <div className="h-1 w-20 bg-slate-900" />
        </div>

        <div className="space-y-16 max-w-5xl">
          {experiences.map((exp, index) => (
            <div key={index} className="grid md:grid-cols-4 gap-8 group">
              <div className="md:col-span-1 space-y-2">
                <div className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400">{exp.period}</div>
                <div className="flex items-center gap-2 text-slate-500 text-sm">
                  <MapPin size={14} />
                  {exp.location}
                </div>
              </div>
              
              <div className="md:col-span-3 space-y-6">
                <div className="space-y-1">
                  <h3 className="text-2xl font-serif font-bold text-slate-900 group-hover:text-[#1e40af] transition-colors">{exp.title}</h3>
                  <div className="text-lg font-medium text-slate-600">{exp.company}</div>
                </div>
                
                <ul className="space-y-4">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-500 leading-relaxed font-light">
                      <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-slate-300 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
