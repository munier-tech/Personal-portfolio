import PageLayout from "../components/PageLayout";

const experiences = [
  {
    title: "IT & Software Development Intern",
    company: "Maansoor",
    period: "September 2026 – Present",
    bullets: [
      "Participating in software development activities.",
      "Performing IT technical support tasks.",
      "Gaining practical networking experience.",
      "Assisting with technical troubleshooting and IT operations.",
    ],
  },
  {
    title: "Business IT Manager & Software Engineer",
    company: "Odey Cafeteria",
    period: "2025–2026",
    bullets: [
      "Supported business operations and customer service.",
      "Assisted customers and handled front-desk responsibilities.",
      "Contributed to daily operational activities.",
      "Combined business operations experience with software engineering knowledge.",
    ],
  },
];

export default function ExperiencePage() {
  return (
    <PageLayout>
      <section className="px-6 py-20">
        <div className="max-w-5xl mx-auto">
          <p className="text-primary font-semibold mb-2 uppercase tracking-[0.2em] text-xs">
            Experience
          </p>
          <h1 className="text-4xl md:text-5xl font-bold mb-10">
            Professional experience
          </h1>

          <div className="space-y-8">
            {experiences.map((experience) => (
              <div
                key={experience.title}
                className="rounded-2xl glass-effect border border-slate-200/80 dark:border-slate-700/80 p-6 md:p-8"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-5">
                  <div>
                    <h2 className="text-2xl font-bold">{experience.title}</h2>
                    <p className="text-primary font-medium mt-1">
                      {experience.company}
                    </p>
                  </div>
                  <span className="text-sm text-slate-500 dark:text-slate-400">
                    {experience.period}
                  </span>
                </div>

                <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-300 leading-relaxed">
                  {experience.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
