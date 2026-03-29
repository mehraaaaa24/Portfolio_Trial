import { useState } from "react";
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
    outcome: "Measurable reduction in manual admin overhead. 100% data integrity maintained post-migration. Significant cost reduction through platform switch without loss of functionality, a leaner, more automated system, better suited to the organisation's actual size and needs.",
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
    title: "AI-Assisted Onboarding Workflow, Make + Airtable",
    tag: "Workflow Automation",
    summary: "Designed and built a multi-step automated onboarding workflow using no-code tools, simulating what a Workday or Zoho native onboarding automation would look like in practice.",
    problem: "Manual onboarding processes require HR to repeat the same administrative steps for every new hire: collecting data, creating records, sending welcome communications, and generating task checklists. In small or scaling teams without a dedicated HRIS administrator, this becomes a consistent source of delay and human error.",
    approach: "Mapped the full onboarding sequence from offer acceptance to day-one readiness. Built the workflow in Make (formerly Integromat) with Airtable as the employee record base. Trigger: a new row added in Airtable (simulating a new hire record created in an HRIS). Workflow steps: auto-generate a welcome email with role-specific details, create a 30/60/90 day onboarding checklist task set, and flag the record to the relevant line manager via a notification. Documented the equivalent Workday-native implementation alongside the build as a comparison.",
    techStack: ["Make (Integromat)", "Airtable", "Email Automation", "Workflow Mapping", "Workday HCM (conceptual equivalent)"],
    outcome: "End-to-end onboarding trigger-to-task workflow built and tested with zero manual intervention after initial setup. Identified three process steps that are commonly done manually in small teams that can be systematised in under two hours using no-code tools.",
    reflections: "The most useful part of this build was documenting the Workday equivalent alongside the Make version, it made clear that the logic is identical, only the interface differs. Understanding the underlying process is what transfers across platforms, not the tool knowledge itself.",
  }
];

export function Projects() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <section id="projects" className="py-16 md:py-24 bg-[#f8fafc]/50">
      <div className="container mx-auto px-6 md:px-20">
        <div className="mb-12 md:mb-20 text-center max-w-3xl mx-auto pt-4">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 mb-4 md:mb-6 tracking-tight">Projects</h2>
          <p className="text-xs md:text-sm text-slate-500 font-light leading-relaxed">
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
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}