import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { X, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ProjectData = {
  icon: string;
  cardTitle: string;
  oneLiner: string;
  modalTitle: string;
  tag: string;
  problem: string;
  approach: string;
  techStack: string[];
  outcome: string;
  reflections: string;
  images?: string[];
  workdayEquivalent?: string;
};

const projectsData: ProjectData[] = [
  {
    icon: "🔄",
    cardTitle: "HRIS Migration",
    oneLiner: "Full platform migration from BambooHR to Zoho People for a multi-region contingent workforce.",
    modalTitle: "BambooHR → Zoho People, Full HRIS Migration",
    tag: "HRIS Migration & Implementation",
    problem: "BambooHR was disproportionately expensive for an organisation under 50 contingent workers and offered limited automation relative to its cost. A leaner, more cost-effective HRIS with stronger automation support was needed.",
    approach: "Conducted a full cost-benefit analysis comparing multiple platforms. Designed the data schema for Zoho People, mapping all existing fields from BambooHR and identifying gaps. Performed full data sanitisation and normalisation before migration. Executed the legacy data import in phases, validating each batch against source records. Conducted post-migration UAT across all modules. Set up role-based access controls (RBAC) aligned to organisational hierarchy.",
    techStack: ["Zoho People", "Zoho Recruit", "BambooHR", "Zoho Blueprint (Workflow Automation)", "Custom Module Configuration", "Data Schema Mapping", "Field Normalisation & Legacy Data Sanitisation", "Role-Based Access Control (RBAC)", "Post-Migration UAT", "CSV Data Migration"],
    outcome: "100% data integrity maintained post-migration. Measurable reduction in manual admin overhead. Significant cost reduction through platform switch with no loss of functionality.",
    reflections: "With more time, I would have built a more structured pre-migration validation checklist to catch data inconsistencies earlier, rather than resolving them batch by batch. I would also have documented a clearer rollback plan as a contingency. The biggest lesson was that data preparation is the most critical phase."
  },
  {
    icon: "⚡",
    cardTitle: "Workflow Automation",
    oneLiner: "Automated a daily cross-departmental reminder system, eliminating manual follow-up entirely.",
    modalTitle: "Automated EOS Reminder System, Smartsheet & Zoho",
    tag: "Workflow Automation",
    problem: "Each department maintained its own overdue task tracker on Smartsheet, requiring daily manual reminders from HR to ensure teams filled them in before end of shift. Inconsistent compliance across departments and time zones.",
    approach: "Mapped the existing manual reminder process to understand timing, audience, and frequency. Configured a scheduled automation in Zoho to send a standardised reminder email to all relevant department members daily before end of shift, prompting them to update their Smartsheet tracker. Set up on a recurring daily schedule with no manual trigger required.",
    techStack: ["Zoho Automation", "Scheduled Email Automation", "Smartsheet", "Recurring Workflow Configuration", "Dynamic Email Templates"],
    outcome: "Eliminated daily manual reminder sending entirely. Improved consistency of tracker completion across departments and time zones. Freed up HR and operations time previously spent on manual follow-up.",
    reflections: "This was a straightforward automation but an important one, it illustrated how much time organisations lose to small, repetitive manual tasks that can be systemised in under an hour. The next iteration would trigger directly from Smartsheet itself when tasks remain overdue past a set threshold, rather than sending a blanket daily reminder regardless of tracker status."
  },
  {
    icon: "🤖",
    cardTitle: "AI Onboarding Workflow",
    oneLiner: "Built a trigger-based onboarding automation using Make and Airtable, zero manual steps post-setup.",
    modalTitle: "AI-Assisted Onboarding Workflow, Make + Airtable",
    tag: "Workflow Automation",
    problem: "Manual onboarding requires HR to repeat the same administrative steps for every new hire across every region: collecting data, creating records, generating documents, routing compliance requirements, notifying IT, and sending communications. In scaling teams without a dedicated HRIS admin, this becomes a consistent source of delay, missed steps, and compliance risk, particularly when hiring across multiple geographies with different legal requirements.",
    approach: "Mapped the full Hire-to-Day 1 sequence from offer acceptance to first-day readiness. Built the workflow in Make (formerly Integromat) with Airtable as the employee record base (acting as the HRIS)\n\nTrigger: new hire record added in Airtable (or HRIS). The workflow then executes five automated outcomes in sequence:\n\n1. A conditional compliance check detects the candidate's region and assigns the correct pre-joining document requirements (India: Form 16, PF, ESIC; US: W-4, I-9, State tax form; UK/EU: Right to Work, NI, GDPR consent) with no manual lookup.\n\n2. A personalised offer letter is auto-generated from a Google Docs template populated with role, start date, and region-specific compliance documents.\n\n3. The IT team receives an instant Slack notification with all hardware setup details.\n\n4. The candidate's Airtable record is updated with the offer letter URL and compliance checklist, feeding directly into the 30/60/90 day onboarding task automation.\n\n5. A personalised welcome email is sent to the hire with their offer letter and pre-joining document list.",
    techStack: ["Make (Integromat)", "Airtable", "Google Docs", "Slack", "Gmail", "Conditional Workflow", "Logic Workflow Mapping", "Workday HCM (conceptual equivalent)"],
    outcome: "End-to-end onboarding workflow built and tested with zero manual intervention after setup. One trigger produces five cross-functional outcomes spanning HR, IT, and the candidate simultaneously. Identified that the core architecture of enterprise HRIS platforms, including conditional routing, document generation, cross-functional notifications, and a centralised record, can be replicated in full using no-code tools.",
    reflections: "",
    images: [
      "/project3/make-flow-v4.png",
      "/project3/airtable-new-hires-v2.png",
      "/project3/airtable-tasks-v2.png",
      "/project3/email-offer-v2.png",
      "/project3/email-manager-v2.png",
      "/project3/slack-it-v2.png"
    ],
    workdayEquivalent: "The equivalent in Workday would use the Onboarding worklet triggered by a hire event in Core HCM, with Business Process Framework handling conditional routing based on Location organization, auto-assigning task groups to the new hire, line manager, and IT based on job profile and location. The logic is identical to what is built here: a trigger, conditional compliance routing, document generation, task assignment, and multi-stakeholder notifications. The process architecture is the same, just different platforms."
  }
];

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Reset image index when opening a new project
  useEffect(() => {
    if (selectedProject !== null) {
      setCurrentImageIndex(0);
      setIsFullscreen(false);
    }
  }, [selectedProject]);

  const nextImage = (imagesLength: number) => {
    setCurrentImageIndex((prev) => (prev + 1) % imagesLength);
  };

  const prevImage = (imagesLength: number) => {
    setCurrentImageIndex((prev) => (prev - 1 + imagesLength) % imagesLength);
  };

  // Handle escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isFullscreen) {
          setIsFullscreen(false);
        } else {
          setSelectedProject(null);
        }
      }
    };
    
    if (selectedProject !== null) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [selectedProject, isFullscreen]);

  return (
    <section id="projects" className="py-16 md:py-24 bg-[#f8fafc]/50 relative">
      <div className="container mx-auto px-6 md:px-20">
        <div className="mb-12 md:mb-20 text-center max-w-3xl mx-auto pt-4">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 mb-4 md:mb-6 tracking-tight">Projects</h2>
          <p className="text-xs md:text-sm text-slate-500 font-light leading-relaxed">
            End-to-end systems work, documented as projects and case studies. Each project represents a real business problem, a technical solution, and a measurable outcome.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[1200px] mx-auto">
          {projectsData.map((project, index) => (
            <div 
              key={index}
              className="bg-white rounded-[2rem] p-8 shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-slate-100 hover:border-[#0d9488]/20 hover:shadow-lg transition-all duration-300 flex flex-col h-full group"
            >
              <div className="text-5xl md:text-6xl text-center mb-6">{project.icon}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 text-center leading-tight">{project.cardTitle}</h3>
              <p className="text-slate-500 text-sm font-medium leading-relaxed text-center mb-6 flex-grow">{project.oneLiner}</p>
              
              <div className="flex justify-center mb-6">
                <Badge variant="secondary" className="bg-[#f0fdf4] text-[#0d9488] border-none px-3 py-1 font-semibold text-xs rounded-md text-center">
                  {project.tag}
                </Badge>
              </div>

              <div className="mt-auto">
                <Button 
                  onClick={() => setSelectedProject(index)}
                  className="w-full rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-medium gap-2"
                >
                  View Project <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Overlay */}
      {selectedProject !== null && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelectedProject(null)}
        >
          <div 
            className="bg-white rounded-[2rem] w-full max-w-[680px] max-h-[90vh] overflow-y-auto shadow-2xl relative animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 p-2 bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-700 rounded-full transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-8 md:p-10 space-y-8">
              <div>
                <Badge variant="secondary" className="bg-[#f0fdf4] text-[#0d9488] border-none px-3 py-1 font-semibold text-xs rounded-md mb-4 inline-block">
                  {projectsData[selectedProject].tag}
                </Badge>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-900 leading-tight pr-8">
                  {projectsData[selectedProject].modalTitle}
                </h3>
              </div>

              <div>
                <h4 className="text-sm font-bold uppercase tracking-[0.15em] text-slate-900 mb-2">Problem</h4>
                <p className="text-slate-600 font-light leading-relaxed">{projectsData[selectedProject].problem}</p>
              </div>
              
              <div>
                <h4 className="text-sm font-bold uppercase tracking-[0.15em] text-slate-900 mb-2">Approach</h4>
                <div className="text-slate-600 font-light leading-relaxed whitespace-pre-wrap">{projectsData[selectedProject].approach}</div>
              </div>
              
              <div>
                <h4 className="text-sm font-bold uppercase tracking-[0.15em] text-slate-900 mb-3">Tech Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {projectsData[selectedProject].techStack.map(tool => (
                    <Badge key={tool} variant="outline" className="px-3 py-1 rounded-md border-[#0d9488]/30 text-[#0d9488] font-medium text-xs bg-[#f0fdf4]/50">
                      {tool}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="text-sm font-bold uppercase tracking-[0.15em] text-slate-900 mb-2">Outcome</h4>
                <p className="text-slate-600 font-light leading-relaxed">{projectsData[selectedProject].outcome}</p>
              </div>

              {projectsData[selectedProject].images && (
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-[0.15em] text-slate-900 mb-4">Process Visuals</h4>
                  
                  <div className="relative rounded-xl overflow-hidden border border-slate-100 shadow-sm bg-slate-50 group cursor-zoom-in" onClick={() => setIsFullscreen(true)}>
                    <div className="relative aspect-video w-full flex items-center justify-center">
                      <img 
                        src={projectsData[selectedProject].images[currentImageIndex]} 
                        alt={`Process step ${currentImageIndex + 1}`} 
                        className="max-w-full max-h-full object-contain p-2" 
                      />
                    </div>
                    
                    {projectsData[selectedProject].images.length > 1 && (
                      <>
                        <button 
                          onClick={(e) => { e.stopPropagation(); prevImage(projectsData[selectedProject].images!.length); }}
                          className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 hover:bg-white text-slate-700 shadow-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          aria-label="Previous image"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button 
                          onClick={(e) => { e.stopPropagation(); nextImage(projectsData[selectedProject].images!.length); }}
                          className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 hover:bg-white text-slate-700 shadow-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          aria-label="Next image"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                        
                        <div className="absolute bottom-3 left-1/2 -translate-y-1/2 flex gap-1.5 px-3 py-1.5 rounded-full bg-black/20 backdrop-blur-sm">
                          {projectsData[selectedProject].images.map((_, i) => (
                            <div 
                              key={i} 
                              className={cn(
                                "w-1.5 h-1.5 rounded-full transition-all",
                                i === currentImageIndex ? "bg-white w-3" : "bg-white/50"
                              )}
                            />
                          ))}
                        </div>
                      </>
                    )}
                  </div>

                  {projectsData[selectedProject].workdayEquivalent && (
                    <div className="mt-4 p-5 bg-slate-50 rounded-xl border border-slate-100">
                      <h5 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Enterprise Context</h5>
                      <p className="text-sm text-slate-600 font-light leading-relaxed">
                        {projectsData[selectedProject].workdayEquivalent}
                      </p>
                    </div>
                  )}
                </div>
              )}
              
              {selectedProject !== 2 && (
                <div className="bg-[#f0fdf4]/50 rounded-2xl p-6 border border-[#0d9488]/10">
                  <h4 className="text-sm font-bold uppercase tracking-[0.15em] text-[#0d9488] mb-2">Reflections</h4>
                  <p className="text-slate-600 font-light leading-relaxed italic">"{projectsData[selectedProject].reflections}"</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Image Overlay */}
      {isFullscreen && selectedProject !== null && projectsData[selectedProject].images && (
        <div 
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/95 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setIsFullscreen(false)}
        >
          <button 
            onClick={(e) => { e.stopPropagation(); setIsFullscreen(false); }}
            className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors z-10 backdrop-blur-sm"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="relative w-full h-full p-4 md:p-12 flex items-center justify-center">
            <img 
              src={projectsData[selectedProject].images[currentImageIndex]} 
              alt={`Fullscreen process step ${currentImageIndex + 1}`} 
              className="max-w-full max-h-full object-contain cursor-zoom-out" 
              onClick={(e) => e.stopPropagation()}
            />
            
            {projectsData[selectedProject].images.length > 1 && (
              <>
                <button 
                  onClick={(e) => { e.stopPropagation(); prevImage(projectsData[selectedProject].images!.length); }}
                  className="absolute left-4 md:left-12 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm flex items-center justify-center transition-colors"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-8 h-8" />
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); nextImage(projectsData[selectedProject].images!.length); }}
                  className="absolute right-4 md:right-12 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm flex items-center justify-center transition-colors"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-8 h-8" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
