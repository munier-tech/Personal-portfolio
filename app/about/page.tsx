import Image from "next/image";
import PageLayout from "../components/PageLayout";

export default function AboutPage() {
  return (
    <PageLayout>
      <section className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 border-b border-ink/10 pb-8 dark:border-white/10">
            <p className="section-kicker mb-5">01 / Profile</p>
            <h1 className="max-w-4xl text-5xl font-black leading-[0.95] tracking-tight md:text-7xl">
              Engineering for practical impact.
            </h1>
          </div>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.78fr_1.22fr]">
            <div className="relative min-h-[430px] border border-ink/10 bg-slate-200 p-3 dark:border-white/10 lg:min-h-[620px]">
              <div className="relative h-full min-h-[406px] overflow-hidden lg:min-h-[594px]">
                <Image src="/images2.jpeg" alt="Muniir Maxamed Yuusuf" fill sizes="(max-width: 1024px) 90vw, 520px" className="object-cover grayscale-[10%]" priority />
              </div>
            </div>
            <div className="lg:pt-8">
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-primary">Professional profile / 2026</p>
              <h2 className="mb-8 text-3xl font-bold md:text-4xl">Software engineering with an operational mindset.</h2>
              <div className="space-y-7 border-l border-ink/15 pl-6 text-lg leading-8 text-muted dark:border-white/15 dark:text-slate-300">
                <p>I am a Software Engineering graduate from Gollis University with practical experience in full-stack web development, database management, IT support, networking, and business technology solutions.</p>
                <p>I design and build web-based management systems and business applications using modern technologies, with experience in frontend development, backend development, API integration, database design, deployment, and troubleshooting.</p>
                <p>I am passionate about solving real-world problems through technology, improving operational efficiency, and delivering reliable software solutions for organizations and businesses.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
