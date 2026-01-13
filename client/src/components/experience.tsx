import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Briefcase, Building2 } from "lucide-react";

const experiences = [
  {
    title: "Human Resources Officer",
    company: "GABA Telepsychiatry",
    location: "Remote",
    period: "Nov 2024 – Present",
    description: [
      "Owned end-to-end people operations for international employees across 4+ regions, managing onboarding, offboarding, and compliance.",
      "Led HRIS Data Governance initiatives, increasing reporting efficiency by 30% and maintaining 100% data accuracy in BambooHR and ZohoRecruit.",
      "Leveraged Generative AI tools to streamline drafting of employment contracts, letters, and policy documentation.",
      "Executed full-cycle recruitment administration and acted as primary point of contact for complex HR queries."
    ]
  },
  {
    title: "Management Intern",
    company: "Rancho Labs",
    location: "Delhi, India",
    period: "Feb 2024 – Apr 2024",
    description: [
      "Supported employer branding efforts resulting in a 10% improvement in lead generation.",
      "Assisted with operational execution of people-related initiatives and internal events to enhance workplace culture.",
      "Contributed to scalable internal processes and office experience management."
    ]
  },
  {
    title: "HR and Admin Intern",
    company: "The Investor Co.",
    location: "Delhi, India",
    period: "Apr 2023 – Jul 2023",
    description: [
      "Engineered a payroll database to streamline compensation tracking for 70+ personnel.",
      "Managed onboarding operations for 70+ interns and ensured 100% audit readiness for employment contracts.",
      "Delivered high-volume HR administration and supported cross-functional initiatives in a fast-paced startup environment."
    ]
  },
  {
    title: "Human Resources Intern",
    company: "BasketHunt Pvt. Ltd.",
    location: "Remote",
    period: "Nov 2022 – Feb 2023",
    description: [
      "Achieved rapid progression to Subject Matter Expert within 30 days.",
      "Supervised a team of 30+ interns, acting as a mentor and first point of contact for administrative issues.",
      "Managed employee and candidate casework through a ticket-based HR system (Freshdesk)."
    ]
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center max-w-2xl mx-auto">
          <Badge variant="outline" className="mb-4 py-1 px-4 border-primary/20 text-primary">Career Journey</Badge>
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Professional Experience</h2>
          <p className="text-muted-foreground">
            A timeline of my professional growth and contributions to high-performance organizations.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto space-y-8">
          {/* Vertical line for desktop */}
          <div className="hidden md:block absolute left-[21px] top-4 bottom-4 w-0.5 bg-border z-0" />

          {experiences.map((exp, index) => (
            <div key={index} className="relative z-10 pl-0 md:pl-16 group">
              {/* Dot for timeline */}
              <div className="hidden md:block absolute left-0 top-6 w-11 h-11 bg-background border-4 border-primary/20 rounded-full flex items-center justify-center transition-colors group-hover:border-primary">
                <Briefcase size={16} className="text-primary" />
              </div>

              <Card className="border-border/50 shadow-sm hover:shadow-md transition-shadow duration-300">
                <CardHeader className="pb-3">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
                    <div>
                      <CardTitle className="text-xl font-bold text-foreground">{exp.title}</CardTitle>
                      <div className="flex items-center gap-2 text-primary font-medium mt-1">
                        <Building2 size={16} />
                        {exp.company}
                      </div>
                    </div>
                    <div className="flex flex-col items-start md:items-end gap-1 text-sm text-muted-foreground min-w-fit">
                      <div className="flex items-center gap-1.5 bg-secondary px-2 py-1 rounded">
                        <Calendar size={14} />
                        {exp.period}
                      </div>
                      <div className="px-1">{exp.location}</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-muted-foreground">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary/60 shrink-0" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
