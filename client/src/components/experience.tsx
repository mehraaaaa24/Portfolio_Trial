const experiences = [
  {
    title: "Human Resources Officer",
    subtitle: "Sole HR lead owning the entire people function end-to-end, from systems architecture to people operations.",
    company: "GABA Telepsychiatry",
    location: "Remote, US",
    period: "NOV 2024 – PRESENT",
    description: [
      "Led end-to-end migration from BambooHR to Zoho People & Recruit — conducting cost-benefit analysis, architecting custom automation modules, and managing legacy data migration, delivering a 30% efficiency gain.",
      "Directed full-cycle recruitment across 7+ countries (US, LATAM, Philippines, India, South Africa, Ireland) using AI-augmented hiring workflows, reducing time-to-hire by 40%.",
      "Designed and deployed a centralised digital supervisor training framework using Zoho Learn, automating weekly leadership development modules for leadership.",
      "Managed the complete employee lifecycle: onboarding, contracts, disciplinary documentation, conflict resolution, and offboarding, as the sole HR function for a multi-national contingent workforce.",
      "Maintained 100% data integrity across diverse regional regulatory requirements as the sole system administrator across all HR platforms.",
      "Introduced pronouns and gender fluidity fields into recruitment forms and the organisation as part of a proactive DEI-inclusive hiring framework.",
      "Served as the first point of contact for all employee relations matters, providing HR guidance and support across time zones and regions."
    ]
  },
  {
    title: "Management Intern",
    subtitle: "Supported employer branding and people-related operational projects.",
    company: "Rancho Labs",
    location: "Delhi, India",
    period: "FEB 2024 – APR 2024",
    description: [
      "Leveraged campaign analytics to optimise employer branding initiatives, improving engagement and lead generation by 10%.",
      "Contributed to office experience initiatives and internal events to enhance workplace culture."
    ]
  },
  {
    title: "HR and Admin Intern",
    subtitle: "Built automated HR infrastructure for a growing startup team.",
    company: "The Investor Co.",
    location: "Delhi, India",
    period: "APR 2023 – JUL 2023",
    description: [
      "Architected a custom automated payroll database for 70+ employees, streamlining compensation tracking.",
      "Managed high-volume digital onboarding operations in a fast-moving environment."
    ]
  },
  {
    title: "Subject Matter Expert, HR",
    subtitle: "Rapidly progressed from intern to Subject Matter Expert within 30 days.",
    company: "BasketHunt Pvt. Ltd.",
    location: "Remote",
    period: "NOV 2022 – FEB 2023",
    description: [
      "Mentored and supervised a team of 30+ interns, acting as the primary point of contact for HR operations.",
      "Standardised HR SOPs to streamline the global onboarding experience.",
      "Managed employee and candidate casework through Freshdesk with professional resolution."
    ]
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-16 md:py-24 bg-[#f8fafc]/50">
      <div className="container mx-auto px-6 md:px-20">
        <div className="mb-12 md:mb-20 text-center max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 mb-4 md:mb-6 tracking-tight">Professional Experience</h2>
          <p className="text-xs md:text-sm text-slate-500 font-light leading-relaxed">
            A track record of building people systems from scratch, owning end-to-end HRIS operations, and delivering measurable efficiency gains.
          </p>
        </div>

        <div className="space-y-6 max-w-5xl mx-auto">
          {experiences.map((exp, index) => (
            <div key={index} className="grid md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-4 text-right pr-8 pt-4">
                <div className="text-sm font-bold uppercase tracking-[0.15em] text-[#0d9488] mb-2">{exp.period}</div>
                <div className="text-xl font-bold text-slate-900 mb-1">{exp.company}</div>
                <div className="text-sm text-slate-400 font-medium mb-4">{exp.location}</div>
                <div className="flex justify-end">
                   <div className="w-3 h-3 rounded-full bg-[#0d9488]" />
                </div>
              </div>
              
              <div className="md:col-span-8 bg-white rounded-[2rem] p-10 shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-slate-100">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{exp.title}</h3>
                <p className="text-lg italic text-slate-500 font-light mb-8 leading-relaxed">
                  {exp.subtitle}
                </p>
                
                <ul className="space-y-6">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex items-start gap-4 text-slate-500 leading-relaxed font-light text-base">
                      <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-slate-200 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
