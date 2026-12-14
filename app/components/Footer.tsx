"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiTwitter, FiArrowUp } from "react-icons/fi";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialLinks = [
    {
      icon: FiGithub,
      href: "https://github.com/munier-tech?tab=overview&from=2026-05-01&to=2026-05-11",
      label: "GitHub",
    },
    {
      icon: FiLinkedin,
      href: "https://linkedin.com/in/munir-yusuf-0b0aa9316/?skipRedirect=true",
      label: "LinkedIn",
    },
    {
      icon: FiTwitter,
      href: "https://twitter.com/munier_tech",
      label: "Twitter",
    },
  ];

  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <footer className="border-t border-ink/10 bg-[#edf0e8] dark:border-white/10 dark:bg-[#070b16]">
      <div className="mx-auto max-w-7xl px-5 py-12 md:px-8">
        <div className="mb-10 grid grid-cols-1 gap-8 md:grid-cols-[1.5fr_1fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="mb-3 text-2xl font-black tracking-tight">
              &lt;Muniir /&gt;
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Full Stack Developer | Building amazing digital experiences
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-semibold mb-4">Follow Me</h4>
            <div className="flex gap-4">
              {socialLinks.map(({ icon: Icon, href, label }, idx) => (
                <motion.a
                  key={idx}
                  href={href}
                  aria-label={label}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 rounded-lg glass-effect hover:glow-effect transition-all"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon size={20} className="text-primary" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent mb-8"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <motion.p
            className="text-sm text-slate-600 dark:text-slate-400 text-center md:text-left"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            © {currentYear} Muniir. All rights reserved.
          </motion.p>

          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, y: -4 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 rounded-lg glass-effect hover:glow-effect transition-all"
            aria-label="Scroll to top"
          >
            <FiArrowUp size={20} className="text-primary" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
