import PageLayout from "../components/PageLayout";

const projects = [
  {
    id: 1,
    title: "Hargeisa iPhone Center Management System",
    description:
      "A business management system for managing mobile phone center operations, customers, inventory, repairs, and related services.",
    tags: ["Python", "Flask", "PostgreSQL", "SQLite", "JavaScript"],
  },
  {
    id: 2,
    title: "AL-QIYAM — Qur'anic Academy Management System",
    description:
      "A school management solution covering student registration, teacher management, class allocation, attendance, Qur'an memorization tracking, and parent notifications.",
    tags: ["MongoDB", "Express.js", "React", "Node.js"],
  },
  {
    id: 3,
    title: "Casri Management System",
    description:
      "A full-stack management application developed using the MERN stack for operational workflows and data management.",
    tags: ["MongoDB", "Express.js", "React", "Node.js"],
  },
  {
    id: 4,
    title: "Business Management Dashboard",
    description:
      "A dashboard and management system design for tracking workflows, business operations, and reporting in a modern interface.",
    tags: ["React", "Tailwind CSS", "JavaScript", "Dashboard"],
  },
];

export default function ProjectsPage() {
  return (
    <PageLayout>
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-primary font-semibold mb-2 uppercase tracking-[0.2em] text-xs">
            Projects
          </p>
          <h1 className="text-4xl md:text-5xl font-bold mb-10">
            Selected projects
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <article
                key={project.id}
                className="rounded-2xl glass-effect border border-slate-200/80 dark:border-slate-700/80 overflow-hidden"
              >
                <div className="h-40 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center">
                  <div className="text-6xl text-primary/30">{project.id}</div>
                </div>

                <div className="p-6">
                  <h2 className="text-2xl font-bold mb-3">{project.title}</h2>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm border border-primary/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
