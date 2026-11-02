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
      className="fixed top-0 w-full z-50 glass-effect border-b"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-3"
          onClick={() => setIsOpen(false)}
        >
          <div className="relative h-10 w-10 overflow-hidden rounded-full border border-slate-300/70 bg-white/60 shadow-sm dark:border-slate-700 dark:bg-slate-900/60">
            <Image
              src="/images.png"
              alt="Brand icon"
              width={40}
              height={40}
              className="h-full w-full object-cover"
            />
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`transition-colors ${
                  isActive
                    ? "text-primary font-semibold"
                    : "text-slate-700 dark:text-slate-300 hover:text-primary dark:hover:text-primary"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          {mounted && (
            <motion.button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-lg glass-effect hover:glow-effect transition-all"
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
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {theme === "dark" ? <FiSun size={20} /> : <FiMoon size={20} />}
            </motion.button>
          )}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-lg glass-effect"
          >
            {isOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </div>

      <motion.div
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
