import PageLayout from "../components/PageLayout";

const skillGroups = [
  {
    title: "Programming languages",
    items: ["JavaScript", "Python", "HTML5", "CSS3", "SQL"],
  },
  {
    title: "Frontend development",
    items: [
      "React.js",
      "Tailwind CSS",
      "Responsive design",
      "UI development",
      "HTML",
      "CSS",
    ],
  },
  {
    title: "Backend development",
    items: [
      "Node.js",
      "Express.js",
      "Flask",
      "REST APIs",
      "CRUD",
      "Authentication",
    ],
  },
  {
    title: "Databases and ORM",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "SQLite",
      "Prisma ORM",
      "Database design",
    ],
  },
  {
    title: "IT and networking",
    items: [
      "IT support",
      "System troubleshooting",
      "Networking fundamentals",
      "Technical assistance",
      "Software installation",
    ],
  },
  {
    title: "Development tools",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Vercel",
      "Neon PostgreSQL",
      "Deployment workflows",
    ],
  },
];

export default function SkillsPage() {
  return (
    <PageLayout>
      <section className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 border-b border-ink/10 pb-8 dark:border-white/10">
            <p className="section-kicker mb-5">02 / Capability</p>
            <h1 className="text-5xl font-black tracking-tight md:text-7xl">Technical capabilities.</h1>
          </div>
          <div className="grid grid-cols-1 border-l border-t border-ink/10 md:grid-cols-2 xl:grid-cols-3 dark:border-white/10">
            {skillGroups.map((group, index) => (
              <article
                key={group.title}
                className="min-h-64 border-b border-r border-ink/10 p-6 md:p-8 dark:border-white/10"
              >
                <p className="mb-6 font-mono text-xs text-muted">/{String(index + 1).padStart(2, "0")}</p>
                <h2 className="mb-5 text-xl font-bold">{group.title}</h2>
                <div className="flex flex-wrap gap-x-5 gap-y-3">
                  {group.items.map((item) => (
                    <span key={item} className="border-b border-primary/40 pb-1 text-sm font-semibold text-ink/75 dark:text-slate-200">{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
