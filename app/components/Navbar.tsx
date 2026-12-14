"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { FiMenu, FiX, FiSun, FiMoon } from "react-icons/fi";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  const menuItems = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Skills", href: "/skills" },
    { label: "Experience", href: "/experience" },
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <motion.nav
      className="fixed top-0 z-50 w-full border-b border-ink/10 bg-light/95 backdrop-blur-md dark:border-white/10 dark:bg-dark/95"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8">
        <Link
          href="/"
          className="flex items-center gap-3"
          onClick={() => setIsOpen(false)}
        >
          <div className="relative h-11 w-11 overflow-hidden border border-ink/15 bg-white dark:border-white/15 dark:bg-slate-900">
            <Image
              src="/images.png"
              alt="Brand icon"
              width={40}
              height={40}
              className="h-full w-full object-cover"
            />
          </div>
          <span className="hidden text-sm font-black tracking-tight sm:block">
            MUNIIR<span className="text-primary">.</span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`transition-colors ${
                  isActive
                    ? "text-primary dark:text-blue-300"
                    : "text-ink/70 hover:text-primary dark:text-slate-300 dark:hover:text-white"
                }`}
              >
                <span className="font-mono text-[10px] text-muted/70">0{menuItems.indexOf(item) + 1}</span>
                {" "}
                {item.label}
              </Link>
            );
          })}
          {mounted && (
            <motion.button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="grid h-10 w-10 place-items-center border border-ink/15 bg-white text-ink hover:border-primary dark:border-white/15 dark:bg-white/5 dark:text-white"
              aria-label="Toggle color theme"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {theme === "dark" ? <FiSun size={20} /> : <FiMoon size={20} />}
            </motion.button>
          )}
        </div>

        <div className="md:hidden flex items-center gap-4">
          {mounted && (
            <motion.button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-lg glass-effect"
              aria-label="Toggle color theme"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {theme === "dark" ? <FiSun size={20} /> : <FiMoon size={20} />}
            </motion.button>
          )}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-lg glass-effect"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </div>

      <motion.div
        id="mobile-navigation"
        className={`md:hidden overflow-hidden glass-effect border-t ${isOpen ? "max-h-64" : "max-h-0"}`}
        animate={{ maxHeight: isOpen ? 280 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="p-6 flex flex-col gap-4">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`text-left ${
                  isActive
                    ? "text-primary font-semibold"
                    : "text-slate-700 dark:text-slate-300 hover:text-primary transition-colors"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </motion.div>
    </motion.nav>
  );
}
