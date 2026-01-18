const experiences = [
  {
    title: "Human Resources Officer",
    subtitle: "Leading HRIS Data Governance and end-to-end people operations for a global workforce.",
    company: "GABA Telepsychiatry",
    location: "Remote",
    period: "NOV 2024 – PRESENT",
    description: [
      "Led HRIS Data Governance initiatives across multiple platforms, increasing reporting efficiency by 30%.",
      "Owned end-to-end International Recruitment and people operations for employees across 4+ regions.",
      "Maintained 100% data accuracy and Global Compliance in HRIS/ATS (BambooHR, ZohoRecruit).",
      "Leveraged Generative AI tools to streamline drafting of contracts and policy documentation."
    ]
  },
  {
    title: "Management Intern",
    subtitle: "Supported people-related projects and employer branding initiatives with a focus on fast-paced learning.",
    company: "Rancho Labs",
    location: "Delhi, India",
    period: "FEB 2024 – APR 2024",
    description: [
      "Achieved rapid progression to Subject Matter Expert within 30 days, demonstrating high learning agility.",
      "Supported internal people-related projects resulting in a 10% improvement in lead generation.",
      "Contributed to office experience initiatives and internal events to enhance workplace culture."
    ]
  },
  {
    title: "HR and Admin Intern",
    subtitle: "Managed high-volume HR administration and onboarding for interns.",
    company: "The Investor Co.",
    location: "Delhi, India",
    period: "APR 2023 – JUL 2023",
    description: [
      "Engineered a payroll database to streamline compensation tracking for 70+ personnel.",
      "Managed onboarding operations for 70+ interns in a fast-moving startup environment."
    ]
  },
  {
    title: "Human Resources Intern",
    subtitle: "Rapidly progressed to Subject Matter Expert in HR operations.",
    company: "BasketHunt Pvt. Ltd.",
    location: "Remote",
    period: "NOV 2022 – FEB 2023",
    description: [
      "Supervised a team of 30+ interns, acting as mentor and first point of contact.",
      "Managed employee and candidate casework through Freshdesk with professional resolution.",
      "Built a strong foundation in HR operations and employee lifecycle support."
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
            A track record of taking ownership, improving processes, and supporting organizational growth.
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
