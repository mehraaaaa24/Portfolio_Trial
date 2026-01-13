import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Laptop, Users, BarChart3, Globe } from "lucide-react";

const skillCategories = [
  {
    title: "HRIS/Systems",
    icon: <Laptop className="w-5 h-5 text-slate-400" />,
    skills: ["BambooHR", "OrangeHRM", "TestGorilla", "ZohoPeople", "LinkedIn Recruiter", "Indeed", "ZohoRecruit"]
  },
  {
    title: "Productivity",
    icon: <Globe className="w-5 h-5 text-slate-400" />,
    skills: ["MS Office Suite (Word, Excel, PowerPoint)", "MS Teams", "Slack", "Smartsheet", "Google Drive", "Outlook", "Teamwork"]
  },
  {
    title: "Key Skills",
    icon: <Users className="w-5 h-5 text-slate-400" />,
    skills: ["HR Operations Excellence", "International Workforce Administration", "End-to-End Recruitment", "Employee Lifecycle Management", "Confidentiality", "HRIS & ATS Governance", "Global Employment Compliance", "Data Accuracy", "Stakeholder Management", "Managerial Coaching Support", "Strategic Problem Solving", "Data-Driven Storytelling", "Policy Implementation & Guidance", "Office Experience Management", "Event Coordination", "ISO 27001 & SOC2 Awareness"]
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-4xl font-serif font-bold text-slate-900 mb-4 tracking-tight">Core Skills</h2>
          <div className="h-1 w-20 bg-slate-900" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl">
          {skillCategories.map((category, index) => (
            <div key={index} className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-50 rounded-lg">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold font-serif text-slate-800">{category.title}</h3>
              </div>
              
              <div className="flex flex-col gap-3">
                {category.skills.map((skill) => (
                  <div key={skill} className="flex items-start gap-3 text-slate-600 group">
                    <CheckCircle2 size={16} className="text-slate-300 mt-1 shrink-0 group-hover:text-[#166534] transition-colors" />
                    <span className="text-base font-light leading-snug">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
