import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Laptop, Users, BarChart3, Globe } from "lucide-react";

const skillCategories = [
  {
    title: "HRIS & Systems",
    icon: <Laptop className="w-6 h-6 text-primary" />,
    skills: ["BambooHR", "OrangeHRM", "TestGorilla", "ZohoPeople", "Freshdesk", "LinkedIn Recruiter", "Indeed", "ZohoRecruit"]
  },
  {
    title: "Productivity Tools",
    icon: <Globe className="w-6 h-6 text-primary" />,
    skills: ["MS Office Suite", "Excel (Advanced)", "PowerPoint", "MS Teams", "Slack", "Smartsheet", "Google Workspace", "Teamwork"]
  },
  {
    title: "Core Competencies",
    icon: <Users className="w-6 h-6 text-primary" />,
    skills: ["HR Operations", "Talent Acquisition", "Employee Lifecycle", "Stakeholder Management", "Policy Implementation", "Compliance & Audit", "Managerial Coaching"]
  },
  {
    title: "Data & Strategy",
    icon: <BarChart3 className="w-6 h-6 text-primary" />,
    skills: ["Data Governance", "HR Analytics", "Reporting & Insights", "Process Optimization", "Strategic Problem Solving", "Data-Driven Storytelling"]
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center max-w-2xl mx-auto">
          <Badge variant="outline" className="mb-4 py-1 px-4 border-primary/20 text-primary">Expertise</Badge>
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Skills & Capabilities</h2>
          <p className="text-muted-foreground">
            A comprehensive toolkit combining technical proficiency with strategic HR competencies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {skillCategories.map((category, index) => (
            <div 
              key={index} 
              className="group p-8 rounded-2xl border border-border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold font-heading">{category.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span 
                    key={skill} 
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium bg-secondary text-secondary-foreground border border-transparent group-hover:border-primary/20 transition-colors"
                  >
                    <CheckCircle2 size={14} className="text-primary/70" />
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
