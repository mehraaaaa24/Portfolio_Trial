import { CheckCircle2, Layout, Users, BarChart3, Globe } from "lucide-react";

const skillCategories = [
  {
    title: "HRIS & Systems",
    icon: <Layout className="w-8 h-8 text-slate-900" />,
    skills: ["Zoho People & Recruit", "BambooHR", "Workday (HCM Basics)", "OrangeHRM", "TestGorilla", "Zoho Learn", "Freshdesk"]
  },
  {
    title: "Automation & AI",
    icon: <Users className="w-8 h-8 text-slate-900" />,
    skills: ["Workflow Automation", "AI-Augmented Hiring", "GenAI Prompt Engineering (IBM Certified)", "Automated Training Frameworks", "Data Migration", "Custom Module Configuration", "People Analytics & Reporting", "HRIS Data Governance"]
  },
  {
    title: "Tools & Interpersonal",
    icon: <BarChart3 className="w-8 h-8 text-slate-900" />,
    skills: ["LinkedIn Recruiter", "MS Office Suite (Excel, PowerPoint, Outlook)", "Google Workspace", "Slack & MS Teams", "Smartsheet", "Stakeholder Management", "Conflict Resolution", "Disciplinary Documentation"]
  },
  {
    title: "Compliance & Governance",
    icon: <Globe className="w-8 h-8 text-slate-900" />,
    skills: ["UK Employment Law (Certified)", "GDPR & Data Protection (Certified)", "US & UK Regional Compliance", "Global Workforce Administration", "HIPAA (Certified)", "100% Data Integrity Management"]
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-6 md:px-20">
        <div className="mb-12 md:mb-20 text-center max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 mb-4 md:mb-6 tracking-tight">Professional Skills</h2>
          <p className="text-xs md:text-sm text-slate-500 font-light leading-relaxed">
            A hands-on toolkit built across HRIS implementation, automation architecture, and global people operations.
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
