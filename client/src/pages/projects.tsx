import { useState } from "react";
import { NavBar } from "@/components/nav-bar";
import { Footer } from "@/components/contact";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp, Download } from "lucide-react";
import { cn } from "@/lib/utils";

const projectsData = [
  {
    title: "BambooHR to Zoho People — Full HRIS Migration",
    tag: "HRIS Migration & Implementation",
    summary: "End-to-end HRIS migration for a global organisation, delivering a 30% efficiency gain and significant cost reduction.",
    problem: "BambooHR, while functional, was disproportionately expensive for an organisation of under 50 employees and offered limited automation capabilities relative to its cost. The UI created friction in day-to-day operations, and the platform's complexity exceeded what the organisation actually needed. A leaner, more cost-effective HRIS with stronger automation support and a more intuitive interface was the right fit. Zoho People offered the same core functionality at a fraction of the cost, with significantly more flexible automation architecture.",
    approach: "Conducted a full cost-benefit analysis comparing BambooHR against Zoho People, evaluating licensing costs, migration complexity, and feature parity. Upon sign-off, I designed the data schema for Zoho People, mapping all existing fields from BambooHR, identifying gaps, and defining new custom fields aligned with Zoho's module architecture to replicate and improve on existing BambooHR functionality. Performed full data sanitisation and normalisation before migration to ensure integrity. Executed the legacy data import in phases, validating each batch against source records. Conducted post-migration UAT (user acceptance testing) across all modules and resolved data discrepancies before go-live. Set up role-based access controls (RBAC) to ensure data visibility aligned with organisational hierarchy.",
    techStack: ["Zoho People", "Zoho Recruit", "BambooHR", "Zoho Blueprint (Workflow Automation)", "Custom Module Configuration", "Data Schema Mapping", "Field Normalisation & Legacy Data Sanitisation", "Role-Based Access Control (RBAC)", "Post-Migration UAT", "CSV Data Migration"],
    outcome: "30% increase in operational efficiency. 100% data integrity maintained post-migration. Significant cost reduction through platform switch without loss of functionality, a leaner, more automated system, better suited to the organisation's actual size and needs.",
    reflections: "With more time, I would have built a more structured pre-migration validation checklist to catch data inconsistencies earlier, rather than resolving them batch by batch. I would also have documented a clearer rollback plan as a contingency. The biggest lesson was that data preparation is the most critical phase."
  },
  {
    title: "Automated EOS Reminder System — Smartsheet & Zoho",
    tag: "Workflow Automation",
    summary: "Designed and deployed a scheduled automated reminder system to ensure consistent end-of-day completion of departmental overdue task trackers.",
    problem: "Each department maintained its own overdue task tracker on Smartsheet, requiring daily manual reminders to ensure teams filled them in before the end of the shift. This created a repetitive administrative burden on HR and operations, with inconsistent compliance across departments and time zones.",
    approach: "Mapped the existing manual reminder process to understand timing, audience, and frequency requirements. Configured a scheduled automation in Zoho to send a standardised reminder email to all relevant department members daily before the end of the shift, prompting them to update their Smartsheet overdue task tracker. Set up the automation to run on a recurring daily schedule without any manual trigger, removing the need for human intervention entirely.",
    techStack: ["Zoho Automation", "Scheduled Email Automation", "Smartsheet", "Recurring Workflow Configuration", "Dynamic Email Templates"],
    outcome: "Eliminated daily manual reminder sending entirely. Improved consistency of tracker completion across departments and time zones. Freed up HR and operations time previously spent on manual follow-up.",
    reflections: "This was a straightforward automation but an important one — it illustrated how much time organisations lose to small, repetitive manual tasks that can be systemised in under an hour. The next iteration would trigger directly from Smartsheet itself when tasks remain overdue past a set threshold, rather than sending a blanket daily reminder regardless of tracker status."
  },
  {
    title: "Diversity in Workforce 2025 — LGBTQ+ Inclusion Research",
    tag: "DEI Research & People Strategy",
    summary: "Led a group research into systemic barriers for LGBTQ+ individuals in the workforce, with a data-backed roadmap for executive leadership.",
    problem: "Despite growing awareness of DEI in organisations, LGBTQ+ individuals continue to face systemic barriers that are rarely addressed at the structural or policy level. Most DEI initiatives focus on surface-level representation metrics without addressing the underlying psychological safety, policy gaps, and bias embedded in recruitment and management practices.",
    approach: "Conducted an in-depth analysis of existing literature, workforce data, and case studies on LGBTQ+ inclusion in professional environments. Applied an intersectionality framework to understand compounding barriers faced by individuals at the intersection of multiple marginalised identities. Translated findings into a practical, data-backed roadmap for executive leadership, covering policy recommendations, recruitment process redesign, management training, and reporting metrics. Applied findings directly to my own recruitment practice, introducing pronouns and gender identity fields into ATS hiring forms to reduce bias at the point of entry.",
    techStack: ["Intersectionality Framework", "Inclusive Recruitment Architecture", "ATS Configuration (Gender Identity Fields)", "People Analytics", "DEI Policy Design", "Qualitative & Quantitative Research Methodology"],
    outcome: "Delivered a data-backed DEI roadmap adopted as a reference framework for executive decision-making. Directly influenced recruitment process design, pronoun and gender fluidity fields introduced into live hiring forms. Contributed to building a more inclusive hiring pipeline with measurable structural changes.",
    reflections: "The research highlighted how much of DEI work is performative rather than structural. The most impactful changes are the unglamorous ones, changing a dropdown field in an ATS, rewriting a job description, updating a policy. I want to continue applying this thinking to systems design, where the infrastructure itself encodes inclusion rather than relying on individual goodwill.",
    pdfLink: "/Vibhuti_LGBTQ_Research.pdf",
    pdfTitle: "Diversity_in_Workforce_LGBTQ.pdf"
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