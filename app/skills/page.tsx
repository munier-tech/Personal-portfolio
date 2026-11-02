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
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-primary font-semibold mb-2 uppercase tracking-[0.2em] text-xs">
            Skills
          </p>
          <h1 className="text-4xl md:text-5xl font-bold mb-10">
            Technical capabilities
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {skillGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl glass-effect border border-slate-200/80 dark:border-slate-700/80 p-6"
              >
                <h2 className="text-xl font-semibold mb-4 text-primary">
                  {group.title}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm border border-primary/20"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
