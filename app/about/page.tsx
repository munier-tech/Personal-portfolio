import Image from "next/image";
import PageLayout from "../components/PageLayout";

export default function AboutPage() {
  return (
    <PageLayout>
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
          <div>
            <p className="text-primary font-semibold mb-2 uppercase tracking-[0.2em] text-xs">
              About Me
            </p>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Professional profile
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              I am a Software Engineering graduate from Gollis University with
              practical experience in full-stack web development, database
              management, IT support, networking, and business technology
              solutions.
            </p>
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              I design and build web-based management systems and business
              applications using modern technologies, with experience in
              frontend development, backend development, API integration,
              database design, deployment, and troubleshooting.
            </p>
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              I am passionate about solving real-world problems through
              technology, improving operational efficiency, and delivering
              reliable software solutions for organizations and businesses.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white/60 dark:bg-slate-900/60 p-4 shadow-xl">
            <div className="relative h-[520px] w-full overflow-hidden rounded-2xl">
              <Image
                src="/images2.jpeg"
                alt="Muniir Maxamed Yuusuf"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
