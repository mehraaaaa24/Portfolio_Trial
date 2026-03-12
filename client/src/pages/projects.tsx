import { useState } from "react";
import { NavBar } from "@/components/nav-bar";
import { Footer } from "@/components/contact";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import lgbtqResearchPdf from "@assets/Vibhuti_LGBTQ_Research.pdf";

const projectsData = [
  {
    title: "BambooHR to Zoho People — Full HRIS Migration",
    tag: "HRIS Migration & Implementation",
    summary: "End-to-end HRIS migration for a global multi-national organisation, delivering a 30% efficiency gain.",
    problem: "The organisation was running on BambooHR — a system that could no longer support the complexity of a rapidly scaling global workforce across 7+ countries. Key pain points included limited custom module support, poor automation capabilities, fragmented data across regions, and no scalable framework for onboarding, training, or compliance tracking.",
    approach: "Conducted a full cost-benefit analysis comparing BambooHR against Zoho People, evaluating licensing costs, migration complexity, and long-term scalability. Upon sign-off, designed the data schema for Zoho People — mapping all existing fields from BambooHR, identifying gaps, and defining new custom fields required for multi-region compliance. Performed full data sanitisation and normalisation before migration to ensure integrity. Executed the legacy data import in phases, configuring custom forms, approval hierarchies, and permission controls tailored to specific geographic entities.",
    techStack: ["Zoho People", "Zoho Recruit", "BambooHR", "Zoho Blueprint (Workflow Automation)", "Custom Module Configuration", "Data Schema Mapping", "Field Normalisation & Legacy Data Sanitisation", "Role-Based Access Control (RBAC)", "Post-Migration UAT", "CSV Data Migration"],
    outcome: "30% increase in operational efficiency. 100% data integrity maintained across all regional regulatory requirements post-migration. Fully automated onboarding and approval workflows replaced manual processes. Scalable system architecture capable of supporting continued global workforce growth.",
    reflections: "With more time, I would have built a more robust data validation script before migration rather than relying on manual batch checks. I would also have created a more detailed rollback plan as a contingency. This project taught me that the most critical phase of any HRIS migration is data preparation — the technical migration itself is secondary to getting the data clean."
  },
  {
    title: "Automated Task Reminder System — Zoho Workflow",
    tag: "Workflow Automation",
    summary: "Designed and deployed a trigger-based automated reminder system to improve team compliance on overdue operational tasks.",
    problem: "The operations team was managing a shared overdue task tracker that required daily manual follow-up to ensure completion. This created a repetitive administrative burden, inconsistent compliance, and significant time lost to manual chasing across time zones.",
    approach: "Mapped the existing manual process to identify trigger points and decision logic. Designed a conditional workflow in Zoho using scheduled automation rules — configured to run daily, check task status against the tracker, and fire personalised reminder emails to the responsible team member if tasks remained incomplete past their due date. Built conditional branching logic to escalate reminders to a manager if a task remained overdue beyond a secondary threshold. Configured dynamic email templates pulling live data from the task record to provide exact context without manual intervention.",
    techStack: ["Zoho Automation", "Zoho Blueprint", "Scheduled Workflow Rules", "Conditional Branching Logic", "Trigger-Based Automation", "Dynamic Email Template Configuration", "Task Dependency Mapping"],
    outcome: "Eliminated daily manual follow-up entirely. Improved operational task completion rates through consistent, automated escalation. Freed up significant HR and operations time previously spent on manual chasing across time zones.",
    reflections: "The next iteration of this system would integrate directly with the project management tool rather than relying on a separate tracker — removing the need for manual data entry as an input to the automation. I would also add a completion acknowledgement trigger to close the loop automatically."
  },
  {
    title: "Diversity in Workforce 2025 — LGBTQ+ Inclusion Research",
    tag: "DEI Research & People Strategy",
    summary: "Group research led by me into systemic barriers for LGBTQ+ individuals in the workforce, with a data-backed roadmap for executive leadership.",
    problem: "Despite growing awareness of DEI in organisations, LGBTQ+ individuals continue to face systemic barriers that are rarely addressed at the structural or policy level. Most DEI initiatives focus on surface-level representation metrics without addressing the underlying psychological safety, policy gaps, and bias embedded in recruitment and management practices.",
    approach: "Conducted an in-depth analysis of existing literature, workforce data, and case studies on LGBTQ+ inclusion in professional environments. Applied an intersectionality framework to understand compounding barriers faced by individuals at the intersection of multiple marginalised identities. Developed a psychological safety index to assess organisational readiness for inclusive practices. Translated findings into a practical, data-backed roadmap for executive leadership — identifying high-impact interventions across the employee lifecycle.",
    techStack: ["Intersectionality Framework", "Psychological Safety Index", "Inclusive Recruitment Architecture", "ATS Configuration (Gender Identity Fields)", "People Analytics", "DEI Policy Design", "Qualitative & Quantitative Research Methodology"],
    outcome: "Delivered a data-backed DEI roadmap adopted as a reference framework for executive decision-making. Directly influenced recruitment process design — pronoun and gender fluidity fields introduced into live hiring forms. Contributed to building a more inclusive hiring pipeline with measurable structural changes.",
    reflections: "The research highlighted how much of DEI work is performative rather than structural. The most impactful changes are the unglamorous ones — changing a dropdown field in an ATS, rewriting a job description, updating a policy. I want to continue applying this thinking to systems design, where the infrastructure itself encodes inclusion rather than relying on individual goodwill.",
    pdfLink: lgbtqResearchPdf,
    pdfTitle: "Diversity_in_Workforce_LGBTQ.pdf"
  },
  {
    title: "Centralised Supervisor Training Framework — Zoho Learn",
    tag: "Learning Systems & Automation",
    summary: "Designed and deployed an automated, centralised training framework for global leadership using Zoho Learn.",
    problem: "The organisation had no standardised training infrastructure for supervisors and managers. Leadership development was ad hoc, inconsistent across regions, and entirely dependent on manual delivery — creating gaps in management quality and compliance awareness across a globally distributed team.",
    approach: "Designed a centralised digital training architecture using Zoho Learn as the delivery platform. Mapped the core competencies required for supervisors across different regions and built a modular course structure — allowing region-specific content to be layered on top of a shared global curriculum. Configured automated weekly module delivery using scheduled assignment rules, ensuring consistent learning cadence without manual administration. Built completion tracking and reporting dashboards integrated directly into the core HRIS platform for seamless compliance auditing.",
    techStack: ["Zoho Learn", "Zoho People (Integration)", "Automated Course Assignment Rules", "Modular Curriculum Architecture", "Completion Tracking & Reporting Dashboards", "Onboarding Workflow Integration", "Role-Based Learning Paths"],
    outcome: "Replaced entirely manual, inconsistent training delivery with a fully automated, scalable framework. Supervisors across all regions now receive consistent, scheduled training with zero manual administration. Completion tracking gives leadership real-time visibility into training compliance for the first time.",
    reflections: "The biggest challenge was designing content that was globally relevant without being too generic to be useful. The modular architecture solved this — but building it required deep understanding of what each region actually needed, which meant significant upfront stakeholder consultation. I would prioritise that discovery phase even more heavily on the next implementation."
  }
];

export default function ProjectsPage() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary/20 selection:text-primary">
      <NavBar />
      <main>
        <section className="py-24 md:py-32 bg-[#f8fafc]/50 min-h-[100svh]">
          <div className="container mx-auto px-6 md:px-20">
            <div className="mb-16 md:mb-24 text-center max-w-3xl mx-auto animate-in slide-in-from-bottom-5 duration-700 fade-in pt-12 md:pt-8">
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6 tracking-tight">Projects</h1>
              <p className="text-base md:text-lg text-slate-500 font-light leading-relaxed">
                End-to-end systems work — documented as case studies. Each project represents a real business problem, a technical solution, and a measurable outcome.
              </p>
            </div>

            <div className="space-y-6 max-w-5xl mx-auto">
              {projectsData.map((project, index) => {
                const isExpanded = expandedIndex === index;
                
                return (
                  <div 
                    key={index} 
                    className={cn(
                      "bg-white rounded-[2rem] p-8 md:p-10 shadow-[0_10px_40px_rgba(0,0,0,0.03)] border relative overflow-hidden group transition-all duration-300 cursor-pointer",
                      isExpanded ? "border-[#0d9488]/30" : "border-slate-100 hover:border-[#0d9488]/20"
                    )}
                    onClick={() => setExpandedIndex(isExpanded ? null : index)}
                  >
                    <div className="absolute top-0 left-0 w-1.5 h-full bg-[#0d9488] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
                    {isExpanded && <div className="absolute top-0 left-0 w-1.5 h-full bg-[#0d9488]" />}
                    
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-2">
                      <div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-2 leading-tight">{project.title}</h3>
                        <Badge variant="secondary" className="bg-[#f0fdf4] text-[#0d9488] border-none px-3 py-1 font-semibold text-xs rounded-md">
                          {project.tag}
                        </Badge>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-full shrink-0 w-fit md:ml-4 flex items-center justify-center">
                        {isExpanded ? (
                          <ChevronUp className="text-slate-400 w-6 h-6 group-hover:text-[#0d9488] transition-colors" />
                        ) : (
                          <ChevronDown className="text-slate-400 w-6 h-6 group-hover:text-[#0d9488] transition-colors" />
                        )}
                      </div>
                    </div>
                    
                    <p className={cn(
                      "text-slate-500 leading-relaxed font-medium text-base transition-all",
                      isExpanded ? "mb-8 mt-6" : "mt-6"
                    )}>
                      {project.summary}
                    </p>

                    {isExpanded && (
                      <div className="space-y-8 animate-in fade-in slide-in-from-top-2 duration-300 pt-4 border-t border-slate-100" onClick={(e) => e.stopPropagation()}>
                        <div>
                          <h4 className="text-sm font-bold uppercase tracking-[0.15em] text-slate-900 mb-2">Problem</h4>
                          <p className="text-slate-500 font-light leading-relaxed">{project.problem}</p>
                        </div>
                        
                        <div>
                          <h4 className="text-sm font-bold uppercase tracking-[0.15em] text-slate-900 mb-2">Approach</h4>
                          <p className="text-slate-500 font-light leading-relaxed">{project.approach}</p>
                        </div>
                        
                        <div>
                          <h4 className="text-sm font-bold uppercase tracking-[0.15em] text-slate-900 mb-3">Tech Stack</h4>
                          <div className="flex flex-wrap gap-2">
                            {project.techStack.map(tool => (
                              <Badge key={tool} variant="outline" className="px-3 py-1 rounded-md border-slate-200 text-slate-500 font-medium text-xs bg-slate-50">
                                {tool}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="text-sm font-bold uppercase tracking-[0.15em] text-slate-900 mb-2">Outcome</h4>
                          <p className="text-slate-500 font-light leading-relaxed">{project.outcome}</p>
                        </div>
                        
                        <div className="bg-[#f0fdf4]/50 rounded-2xl p-6 border border-[#0d9488]/10">
                          <h4 className="text-sm font-bold uppercase tracking-[0.15em] text-[#0d9488] mb-2">Reflections</h4>
                          <p className="text-slate-600 font-light leading-relaxed italic">"{project.reflections}"</p>
                        </div>

                        {project.pdfLink && (
                          <div className="pt-2">
                            <a 
                              href={project.pdfLink} 
                              download={project.pdfTitle} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-block"
                            >
                              <Button className="gap-2 bg-[#0d9488] hover:bg-[#0d9488]/90 text-white rounded-xl shadow-sm">
                                <Download className="w-4 h-4" />
                                Download Research Paper
                              </Button>
                            </a>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}