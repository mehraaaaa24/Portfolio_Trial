import { FolderGit2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    title: "BambooHR to Zoho People Migration",
    tag: "HRIS Migration",
    description: "A full-lifecycle HRIS migration for a global organisation — from initial cost-benefit analysis through data cleaning, field mapping, legacy data import, custom module configuration, and post-migration integrity validation. Delivered a 30% efficiency gain and 100% data accuracy across a multi-national workforce.",
    tools: ["Zoho People", "BambooHR", "Data Mapping", "Custom Automation"]
  },
  {
    title: "Automated Task Reminder System",
    tag: "Workflow Automation",
    description: "Designed and built an automated daily email reminder workflow for a global team to complete overdue tracker tasks — reducing manual follow-up and improving operational compliance. Built using Zoho automation with trigger-based logic and scheduled execution.",
    tools: ["Zoho Automation", "Workflow Design", "Trigger Logic"]
  },
  {
    title: "Diversity in Workforce 2025 — DEI Research",
    tag: "Research & DEI",
    description: "Led independent research into systemic barriers faced by LGBTQ+ individuals in the workforce. Developed a data-backed roadmap for executive leadership to build psychologically safe and inclusive workplaces. Applied findings directly to recruitment process design, including introducing pronouns and gender fluidity fields in hiring forms.",
    tools: ["People Analytics", "DEI Framework", "Research & Reporting"]
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-6 md:px-20">
        <div className="mb-12 md:mb-20 text-center max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 mb-4 md:mb-6 tracking-tight">Projects</h2>
          <p className="text-xs md:text-sm text-slate-500 font-light leading-relaxed">
            Hands-on systems work — real problems, real solutions.
          </p>
        </div>

        <div className="space-y-6 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <div key={index} className="bg-white rounded-[2rem] p-8 md:p-10 shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-slate-100 relative overflow-hidden group hover:border-[#0d9488]/30 transition-colors">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-[#0d9488] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
              
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2 leading-tight">{project.title}</h3>
                  <Badge variant="secondary" className="bg-[#f0fdf4] text-[#0d9488] border-none px-3 py-1 font-semibold text-xs rounded-md">
                    {project.tag}
                  </Badge>
                </div>
                <div className="p-3 bg-slate-50 rounded-full shrink-0 w-fit">
                  <FolderGit2 className="text-slate-400 w-6 h-6" />
                </div>
              </div>
              
              <p className="text-slate-500 leading-relaxed font-light text-base mb-8">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {project.tools.map(tool => (
                  <Badge key={tool} variant="outline" className="px-4 py-1.5 rounded-full border-slate-200 text-slate-500 font-medium text-xs bg-slate-50">
                    {tool}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
