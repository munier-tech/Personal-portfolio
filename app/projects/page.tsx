import PageLayout from "../components/PageLayout";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiGithub } from "react-icons/fi";

interface Project {
  id: number;
  title: string;
  fullName?: string;
  description: string;
  tags: string[];
  image?: string;
  detailsUrl?: string;
}

const projects: Project[] = [
  {
    id: 0,
    title: "GIMS",
    fullName: "Government Institutional Management System",
    description:
      "A full-stack institutional management platform for employee records, departments, administrative documents, approvals, attendance, notifications, and reporting.",
    tags: ["Go", "Gin", "GORM", "PostgreSQL", "React", "Vite", "Zustand"],
    image: "/projects/gims-reports.png",
    detailsUrl: "/projects/gims",
  },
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
      <section className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 border-b border-ink/10 pb-8 dark:border-white/10">
            <p className="section-kicker mb-5">04 / Selected work</p>
            <h1 className="text-5xl font-black tracking-tight md:text-7xl">Systems, shipped.</h1>
          </div>
          <div className="grid grid-cols-1 border-l border-t border-ink/10 md:grid-cols-2 dark:border-white/10">
            {projects.map((project, index) => (
              <article
                key={project.id}
                className={`${project.id === 0 ? "md:col-span-2" : ""} border-b border-r border-ink/10 dark:border-white/10`}
              >
                <div className={`relative overflow-hidden bg-slate-200 dark:bg-slate-900 ${project.id === 0 ? "h-[300px] md:h-[480px]" : "h-[220px]"}`}>
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={`${project.title} project screenshot`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="text-6xl text-primary/30">{project.id}</div>
                  )}
                </div>

                <div className="p-6 md:p-8">
                  <p className="mb-4 font-mono text-xs text-muted">PROJECT / {String(index + 1).padStart(2, "0")}</p>
                  {project.fullName && (
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary mb-2">
                      {project.fullName}
                    </p>
                  )}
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

                  {project.detailsUrl && (
                    <div className="flex items-center gap-5 pt-5 mt-5 border-t border-slate-200 dark:border-slate-700">
                      <Link
                        href={project.detailsUrl}
                        className="flex items-center gap-2 text-sm font-semibold text-primary"
                      >
                        View Details <FiArrowRight size={16} />
                      </Link>
                      {project.id === 0 && (
                        <a
                          href="https://github.com/munier-tech/Government-Institutional-Management-System-GIMS-.git"
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-2 text-sm font-semibold text-primary"
                        >
                          GitHub <FiGithub size={16} />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
