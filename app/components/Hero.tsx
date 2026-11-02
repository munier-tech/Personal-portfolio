"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const socialLinks = [
    { icon: FiGithub, label: "GitHub", href: "https://github.com/munier-tech" },
    {
      icon: FiLinkedin,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/munir-yusuf-0b0aa9316/",
    },
    { icon: FiMail, label: "Email", href: "mailto:muniry399@gmail.com" },
  ];

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-20 px-6"
    >
      <motion.div
        className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-10 items-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="text-center lg:text-left">
          <motion.div variants={itemVariants} className="inline-block mb-6">
            <div className="px-4 py-2 rounded-full glass-effect border border-primary/30">
              <p className="text-sm font-medium text-primary">
                Software Engineer • Full-Stack Developer • IT Specialist
              </p>
            </div>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
          >
            Muniir Maxamed Yuusuf
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-2xl text-slate-600 dark:text-slate-300 mb-6 max-w-3xl lg:max-w-none"
          >
            Full-Stack Developer | Software Engineer | IT Specialist
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-3xl lg:max-w-none"
          >
            I am a Software Engineering graduate from Gollis University with
            hands-on experience in full-stack web development, database systems,
            IT support, networking, and business technology solutions.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12"
          >
            <Link href="/projects">
              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 20px 40px rgba(99, 102, 241, 0.3)",
                }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold flex items-center justify-center gap-2 hover:shadow-lg"
              >
                View My Work <FiArrowRight />
              </motion.button>
            </Link>
            <motion.a
              href="mailto:muniry399@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 rounded-lg glass-effect hover:glow-effect font-semibold flex items-center justify-center gap-2"
            >
              Contact Me <FiMail />
            </motion.a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex justify-center lg:justify-start gap-6"
          >
            {socialLinks.map(({ icon: Icon, label, href }, idx) => (
              <motion.a
                key={idx}
                href={href}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                className="p-3 rounded-lg glass-effect hover:glow-effect"
                aria-label={label}
              >
                <Icon size={24} />
              </motion.a>
            ))}
          </motion.div>
        </div>

        <motion.div variants={itemVariants} className="relative">
          <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white/60 p-3 shadow-2xl dark:border-slate-700/80 dark:bg-slate-900/60">
            <div className="relative h-[520px] w-full overflow-hidden rounded-[1.5rem]">
              <Image
                src="/images2.jpeg"
                alt="Muniir Maxamed Yuusuf"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
