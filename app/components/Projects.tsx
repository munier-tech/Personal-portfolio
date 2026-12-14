"use client";

import { motion } from "framer-motion";
import { FiExternalLink, FiGithub, FiArrowRight } from "react-icons/fi";
import Image from "next/image";
import Link from "next/link";

interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  detailsUrl?: string;
  image?: string;
  category?: string;
}

const skillGroups = [
  {
    title: "Programming languages",
    items: ["JavaScript", "Python", "HTML5", "CSS3", "SQL"],
  },
  {
    title: "Frontend development",
    items: ["React.js", "Tailwind CSS", "Responsive design", "UI development"],
  },
  {
    title: "Backend development",
    items: ["Node.js", "Express.js", "Flask", "REST APIs", "Authentication"],
  },
  {
    title: "Databases and ORM",
    items: ["PostgreSQL", "MySQL", "MongoDB", "SQLite", "Prisma ORM"],
  },
  {
    title: "IT and networking",
    items: [
      "IT support",
      "System troubleshooting",
      "Networking fundamentals",
      "Software installation",
    ],
  },
  {
    title: "Development tools",
    items: ["Git", "GitHub", "VS Code", "Vercel", "Neon PostgreSQL"],
  },
];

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

const projects: Project[] = [
  {
    id: 0,
    title: "GIMS",
    description:
      "Government Institutional Management System — a full-stack platform for employee records, departments, document approvals, attendance, reporting, and role-based administration.",
    tags: ["Go", "Gin", "GORM", "PostgreSQL", "React", "Vite"],
    githubUrl:
      "https://github.com/munier-tech/Government-Institutional-Management-System-GIMS-.git",
    detailsUrl: "/projects/gims",
    image: "/projects/gims-reports.png",
    category: "Government & Institutional Management",
  },
  {
    id: 1,
    title: "Hargeisa iPhone Center Management System",
    description:
      "A business management system for managing mobile phone center operations, customers, inventory, repairs, and related services.",
    tags: ["Python", "Flask", "PostgreSQL", "SQLite", "JavaScript"],
    githubUrl: "https://github.com/munier-tech",
  },
  {
    id: 2,
    title: "AL-QIYAM — Qur'anic Academy Management System",
    description:
      "A school management solution covering student registration, teacher management, class allocation, attendance, Qur'an memorization tracking, and parent notifications.",
    tags: ["MongoDB", "Express.js", "React", "Node.js"],
    githubUrl: "https://github.com/munier-tech",
  },
  {
    id: 3,
    title: "Casri Management System",
    description:
      "A full-stack management application developed using the MERN stack for operational workflows and data management.",
    tags: ["MongoDB", "Express.js", "React", "Node.js"],
    githubUrl: "https://github.com/munier-tech",
  },
  {
    id: 4,
    title: "Business Management Dashboard",
    description:
      "A dashboard and management system design for tracking workflows, business operations, and reporting in a modern interface.",
    tags: ["React", "Tailwind CSS", "JavaScript", "Dashboard"],
    githubUrl: "https://github.com/munier-tech",
  },
];

export default function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section
      id="projects"
      className="py-20 px-6 bg-slate-50 dark:bg-slate-950/50"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          id="skills"
          className="mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-semibold mb-2 uppercase tracking-[0.2em] text-xs">
            Technical Skills
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            My technical capabilities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {skillGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl glass-effect border border-slate-200/80 dark:border-slate-700/80 p-6"
              >
                <h3 className="text-lg font-semibold mb-4 text-primary">
                  {group.title}
                </h3>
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
        </motion.div>

        <motion.div
          id="experience"
          className="mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-semibold mb-2 uppercase tracking-[0.2em] text-xs">
            Professional Experience
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-8">Experience</h2>
          <div className="space-y-6">
            {experiences.map((experience) => (
              <div
                key={experience.title}
                className="rounded-2xl glass-effect border border-slate-200/80 dark:border-slate-700/80 p-6"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-2xl font-bold">{experience.title}</h3>
                    <p className="text-primary font-medium">
                      {experience.company}
                    </p>
                  </div>
                  <span className="text-sm text-slate-500 dark:text-slate-400">
                    {experience.period}
                  </span>
                </div>
                <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-300">
                  {experience.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-semibold mb-2 uppercase tracking-[0.2em] text-xs">
            Projects
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Selected projects
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Full-stack applications, management systems, and technology
            solutions built for business operations and digital workflows.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group h-full"
            >
              <div className="h-full rounded-xl glass-effect hover:glow-effect transition-all duration-300 overflow-hidden flex flex-col">
                <div className="h-40 md:h-48 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center relative overflow-hidden">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={`${project.title} project screenshot`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-top"
                    />
                  ) : (
                    <>
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-600 opacity-0 group-hover:opacity-10"
                        animate={{ rotate: [0, 360] }}
                        transition={{
                          duration: 20,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                      <div className="text-6xl text-primary/30">{project.id}</div>
                    </>
                  )}
                </div>

                <div className="p-6 flex-grow flex flex-col">
                  {project.category && (
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary mb-2">
                      {project.category}
                    </p>
                  )}
                  <h3 className="text-xl font-bold mb-2 group-hover:gradient-text transition-all">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 flex-grow">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                    {project.detailsUrl && (
                      <motion.div whileHover={{ x: 4 }}>
                        <Link
                          href={project.detailsUrl}
                          className="flex items-center gap-2 text-sm font-semibold text-primary hover:text-secondary"
                        >
                          View Details <FiArrowRight size={16} />
                        </Link>
                      </motion.div>
                    )}
                    {project.liveUrl && (
                      <motion.a
                        href={project.liveUrl}
                        className="flex items-center gap-2 text-sm font-semibold text-primary hover:text-secondary"
                        whileHover={{ x: 4 }}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Live <FiExternalLink size={16} />
                      </motion.a>
                    )}
                    {project.githubUrl && (
                      <motion.a
                        href={project.githubUrl}
                        className="flex items-center gap-2 text-sm font-semibold text-primary hover:text-secondary"
                        whileHover={{ x: 4 }}
                        target="_blank"
                        rel="noreferrer"
                      >
                        GitHub <FiGithub size={16} />
                      </motion.a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
