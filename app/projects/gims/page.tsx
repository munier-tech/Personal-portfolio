import Image from "next/image";
import PageLayout from "../../components/PageLayout";
import { FiGithub } from "react-icons/fi";

const implementedFeatures = [
  "JWT authentication, bcrypt password hashing, and protected API routes",
  "User, role, and granular permission management",
  "Employee and department administration",
  "Administrative records with attachments and workflow statuses",
  "Document submit, review, approve, and reject workflows",
  "Daily attendance tracking and department-scoped reporting",
  "Notifications and comprehensive activity logs",
  "Dashboard summaries and Excel/PDF report exports",
  "Institution settings, profile editing, and avatar uploads",
];

const architecture = [
  ["Handlers", "Parse HTTP requests, validate input, and return responses."],
  ["Services", "Coordinate business rules and application workflows."],
  ["Repositories", "Perform concrete GORM data operations."],
  ["GORM", "Map relational entities and relationships."],
  ["PostgreSQL", "Persist institutional records and application data."],
];

export default function GimsProjectPage() {
  return (
    <PageLayout>
      <main className="px-5 pb-20 md:px-8">
        <div className="mx-auto max-w-7xl">
          <section className="grid items-center gap-10 border-b border-ink/10 py-16 md:py-24 lg:grid-cols-[1.15fr_0.85fr] dark:border-white/10">
            <div>
              <p className="text-primary font-semibold mb-3 uppercase tracking-[0.2em] text-xs">
                Government &amp; Institutional Management
              </p>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-5">
                GIMS
              </h1>
              <p className="text-xl md:text-2xl text-primary font-semibold mb-5">
                Government Institutional Management System
              </p>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg mb-7">
                GIMS is a full-stack institutional management application designed
                to organize administrative operations, employee records,
                departments, document workflows, attendance, notifications, and
                reporting in one access-controlled platform.
              </p>
              <a
                href="https://github.com/munier-tech/Government-Institutional-Management-System-GIMS-.git"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-primary bg-primary px-5 py-3 font-bold text-white transition hover:bg-blue-700"
              >
                <FiGithub size={18} />
                View Repository
              </a>
            </div>
            <div className="relative h-[260px] overflow-hidden border border-ink/10 md:h-[360px] dark:border-white/10">
              <Image
                src="/projects/gims-reports.png"
                alt="GIMS reports interface"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-top"
              />
            </div>
          </section>

          <section className="grid border-l border-t border-ink/10 md:grid-cols-3 mb-16 dark:border-white/10">
            {[
              ["Problem", "Institutional operations often require reliable coordination across users, departments, employee records, administrative documents, and approval activity."],
              ["Solution", "GIMS centralizes these workflows with a structured backend API and a responsive React interface designed around role-based access."],
              ["Engineering focus", "Maintainable separation of handlers, services, repositories, GORM models, and PostgreSQL persistence."],
            ].map(([title, text]) => (
              <article
                key={title}
                className="border-b border-r border-ink/10 p-6 dark:border-white/10"
              >
                <h2 className="text-xl font-bold mb-3">{title}</h2>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  {text}
                </p>
              </article>
            ))}
          </section>

          <section className="mb-16">
            <p className="text-primary font-semibold mb-2 uppercase tracking-[0.2em] text-xs">
              Implemented capabilities
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-8">
              What GIMS provides
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {implementedFeatures.map((feature) => (
                <div
                  key={feature}
                  className="rounded-xl glass-effect border border-slate-200/80 dark:border-slate-700/80 px-5 py-4 text-slate-700 dark:text-slate-200"
                >
                  {feature}
                </div>
              ))}
            </div>
          </section>

          <section className="grid lg:grid-cols-2 gap-8 mb-16">
            <article className="rounded-2xl glass-effect border border-slate-200/80 dark:border-slate-700/80 p-7">
              <h2 className="text-2xl font-bold mb-5">Backend architecture</h2>
              <div className="space-y-3">
                {architecture.map(([name, description]) => (
                  <div
                    key={name}
                    className="grid grid-cols-[100px_1fr] gap-3 border-b border-slate-200/70 dark:border-slate-700/70 pb-3 last:border-0"
                  >
                    <strong className="text-primary">{name}</strong>
                    <span className="text-slate-600 dark:text-slate-300">
                      {description}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-5 font-mono text-sm text-primary">
                Handler → Service → Repository → GORM → PostgreSQL
              </p>
            </article>

            <article className="rounded-2xl glass-effect border border-slate-200/80 dark:border-slate-700/80 p-7">
              <h2 className="text-2xl font-bold mb-5">Security approach</h2>
              <ul className="space-y-3 text-slate-600 dark:text-slate-300 list-disc list-inside">
                <li>JWT authentication for protected routes</li>
                <li>bcrypt password hashing</li>
                <li>Permission middleware and role-aware API protection</li>
                <li>Backend input validation and GORM parameterized queries</li>
                <li>Validated file uploads and configurable environment secrets</li>
                <li>Soft deletes with database constraints and partial unique indexes</li>
              </ul>
            </article>
          </section>

          <section className="mb-16">
            <p className="text-primary font-semibold mb-2 uppercase tracking-[0.2em] text-xs">
              Technology stack
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-8">
              Verified implementation
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                ["Backend", "Go, Gin, GORM"],
                ["Database", "PostgreSQL"],
                ["Frontend", "React 18, Vite, Tailwind CSS"],
                ["State & Tools", "Zustand, Axios, Recharts, React Hook Form"],
              ].map(([title, text]) => (
                <div
                  key={title}
                  className="rounded-xl bg-primary/10 border border-primary/20 p-5"
                >
                  <h3 className="font-bold text-primary mb-2">{title}</h3>
                  <p className="text-sm text-slate-700 dark:text-slate-200">{text}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-16">
            <p className="text-primary font-semibold mb-2 uppercase tracking-[0.2em] text-xs">
              Screenshots
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-8">
              Interface highlights
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                ["/projects/gims-reports.png", "Report selection and export interface"],
                ["/projects/gims-profile.png", "Profile management and account settings"],
              ].map(([src, caption]) => (
                <figure
                  key={src}
                  className="rounded-2xl overflow-hidden border border-slate-200/80 dark:border-slate-700/80 bg-slate-100 dark:bg-slate-900"
                >
                  <div className="relative h-[260px] md:h-[320px]">
                    <Image
                      src={src}
                      alt={caption}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="p-4 text-sm text-slate-600 dark:text-slate-300">
                    {caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section className="rounded-2xl glass-effect border border-slate-200/80 dark:border-slate-700/80 p-7">
            <h2 className="text-2xl font-bold mb-4">My engineering contributions</h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Designed and developed the full-stack application structure,
              REST API endpoints, PostgreSQL data model, GORM repositories,
              authentication and authorization middleware, React interface,
              reporting workflows, file handling, and operational modules.
              The project uses concrete repository structures and a clear
              handler–service–repository split rather than interface-heavy
              abstractions.
            </p>
          </section>
        </div>
      </main>
    </PageLayout>
  );
}
