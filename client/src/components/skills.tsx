import { CheckCircle2, Layout, Users, BarChart3, Globe } from "lucide-react";

const skillCategories = [
  {
    title: "HRIS & Systems",
    icon: <Layout className="w-8 h-8 text-slate-900" />,
    skills: ["BambooHR", "OrangeHRM", "TestGorilla", "ZohoPeople", "ZohoRecruit", "Freshdesk", "LinkedIn Recruiter", "Indeed", "Glassdoor", "Monster", "Seek", "Naukri", "Internshala", "Reed"]
  },
  {
    title: "Core Competencies",
    icon: <Users className="w-8 h-8 text-slate-900" />,
    skills: ["Stakeholder Management", "Managerial Coaching", "Strategic Problem Solving", "Data-Driven Storytelling", "Policy Implementation", "Talent Acquisition", "Employee Lifecycle", "Office Experience Management", "Generative AI", "AI Automation"]
  },
  {
    title: "Productivity & Tools",
    icon: <BarChart3 className="w-8 h-8 text-slate-900" />,
    skills: ["MS Office Suite", "MS Teams", "Slack", "Smartsheet", "Google Drive", "Outlook", "Teamwork"]
  },
  {
    title: "Global & Compliance",
    icon: <Globe className="w-8 h-8 text-slate-900" />,
    skills: ["International Workforce Admin", "Global Employment Compliance", "Right to Work Governance", "HIPAA", "ISO 27001 Awareness", "SOC2 Awareness", "Data Integrity (100% Accuracy)"]
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-6 md:px-20">
        <div className="mb-12 md:mb-20 text-center max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 mb-4 md:mb-6 tracking-tight">Professional Skills</h2>
          <p className="text-xs md:text-sm text-slate-500 font-light leading-relaxed">
            A comprehensive toolkit combining technical proficiency in modern HR systems with strategic people operations expertise.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 max-w-[1400px] mx-auto">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-slate-50/50 rounded-[2rem] p-6 border border-slate-100 flex flex-col">
              <div className="mb-6">
                 <h3 className="text-xl font-bold font-serif text-slate-900 leading-tight mb-1">{category.title}</h3>
                 {category.title.includes("&") && <div className="h-0.5 w-6 bg-slate-900/10 mt-1" />}
              </div>
              
              <div className="flex flex-col gap-3">
                {category.skills.map((skill) => (
                  <div key={skill} className="flex items-center gap-2.5 text-slate-600">
                    <CheckCircle2 size={16} className="text-[#0d9488] shrink-0" />
                    <span className="text-sm font-medium text-slate-700">{skill}</span>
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
