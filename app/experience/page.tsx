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
      <section className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 border-b border-ink/10 pb-8 dark:border-white/10">
            <p className="section-kicker mb-5">03 / Field notes</p>
            <h1 className="text-5xl font-black tracking-tight md:text-7xl">Professional experience.</h1>
          </div>
          <div className="border-t border-ink/10 dark:border-white/10">
            {experiences.map((experience, index) => (
              <article
                key={experience.title}
                className="grid border-b border-ink/10 py-8 md:grid-cols-[120px_1fr] md:py-12 dark:border-white/10"
              >
                <p className="mb-5 font-mono text-xs text-muted md:mb-0">EX/{String(index + 1).padStart(2, "0")}</p>
                <div>
                <div className="mb-6 flex flex-col justify-between gap-3 md:flex-row md:items-start">
                  <div>
                    <h2 className="text-2xl font-bold md:text-3xl">{experience.title}</h2>
                    <p className="mt-2 font-bold text-primary">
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
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
