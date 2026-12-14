"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

export default function Hero() {
  const socialLinks = [
    { icon: FiGithub, label: "GitHub", href: "https://github.com/munier-tech" },
    { icon: FiLinkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/munir-yusuf-0b0aa9316/" },
    { icon: FiMail, label: "Email", href: "mailto:muniry399@gmail.com" },
  ];

  return (
    <section id="home" className="relative min-h-[calc(100vh-5rem)] overflow-hidden border-b border-ink/10 dark:border-white/10">
      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl grid-cols-1 items-stretch lg:grid-cols-[1.12fr_0.88fr]">
        <motion.div
          className="flex flex-col justify-center px-5 py-16 md:px-8 lg:py-20"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-8 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-secondary" />
            <p className="section-kicker">Available / Engineering index</p>
          </div>
          <h1 className="text-balance max-w-4xl text-[clamp(3.4rem,8vw,7.8rem)] font-black leading-[0.82] tracking-[-0.065em]">
            Muniir
            <span className="block text-primary">Maxamed.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg font-semibold leading-relaxed text-ink/80 dark:text-slate-200 md:text-xl">
            Full-stack software engineer &amp; IT specialist building reliable systems for real operations.
          </p>
          <p className="mt-4 max-w-xl text-base leading-7 text-muted dark:text-slate-400">
            Software Engineering graduate from Gollis University. Experienced across web development,
            database systems, IT support, networking, and business technology solutions.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/projects" className="inline-flex h-12 items-center justify-center gap-3 bg-primary px-6 font-bold text-white hover:bg-blue-700">
              View selected work <FiArrowRight />
            </Link>
            <a href="mailto:muniry399@gmail.com" className="inline-flex h-12 items-center justify-center gap-3 border border-ink/20 px-6 font-bold hover:border-primary hover:text-primary dark:border-white/20 dark:hover:border-blue-300">
              Start a conversation <FiMail />
            </a>
          </div>
          <div className="mt-10 flex items-center gap-3">
            {socialLinks.map(({ icon: Icon, label, href }, idx) => (
              <a
                key={idx}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="grid h-11 w-11 place-items-center border border-ink/15 bg-white text-ink transition hover:-translate-y-1 hover:border-primary hover:text-primary dark:border-white/15 dark:bg-white/5 dark:text-white"
                aria-label={label}
              >
                <Icon size={24} />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="relative min-h-[480px] border-t border-ink/10 lg:border-l lg:border-t-0 dark:border-white/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <div className="absolute inset-0 lg:inset-8">
            <div className="relative h-full w-full overflow-hidden border border-ink/10 bg-slate-200 dark:border-white/10">
              <Image src="/images2.jpeg" alt="Muniir Maxamed Yuusuf" fill sizes="(max-width: 1024px) 90vw, 420px" className="object-cover object-center grayscale-[12%]" priority />
              <div className="absolute bottom-0 left-0 border-r border-t border-ink/10 bg-light px-4 py-3 dark:border-white/10 dark:bg-dark">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Portrait / 01</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
