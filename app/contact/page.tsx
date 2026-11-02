"use client";

import { useState } from "react";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import { motion } from "framer-motion";
import PageLayout from "../components/PageLayout";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setSubmitted(true);
      setIsLoading(false);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setSubmitted(false), 3000);
    }, 1200);
  };

  const contactInfo = [
    {
      icon: FiMail,
      label: "Email",
      value: "muniry399@gmail.com",
      href: "mailto:muniry399@gmail.com",
    },
    {
      icon: FiPhone,
      label: "Phone",
      value: "+252 63-6965531",
      href: "tel:+25263966531",
    },
    {
      icon: FiMapPin,
      label: "Location",
      value: "Hargeisa, Somaliland",
      href: "https://maps.google.com/?q=Hargeisa, Somaliland",
    },
  ];

  return (
    <PageLayout>
      <section className="px-6 py-20">
        <div className="max-w-5xl mx-auto">
          <p className="text-primary font-semibold mb-2 uppercase tracking-[0.2em] text-xs">
            Contact
          </p>
          <h1 className="text-4xl md:text-5xl font-bold mb-10">
            Let&apos;s build something reliable together
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium mb-2"
                  >
                    Your Name
                  </label>
                  <motion.input
                    whileFocus={{ scale: 1.02 }}
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg glass-effect focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-2"
                  >
                    Your Email
                  </label>
                  <motion.input
                    whileFocus={{ scale: 1.02 }}
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg glass-effect focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium mb-2"
                  >
                    Your Message
                  </label>
                  <motion.textarea
                    whileFocus={{ scale: 1.02 }}
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg glass-effect focus:outline-none focus:ring-2 focus:ring-primary resize-none transition-all"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isLoading}
                  className="w-full px-8 py-3 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold hover:shadow-lg hover:glow-effect disabled:opacity-50 transition-all"
                >
                  {isLoading
                    ? "Sending..."
                    : submitted
                      ? "Message Sent! ✓"
                      : "Send Message"}
                </motion.button>
              </form>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-2xl font-bold mb-4">Contact information</h2>
                <p className="text-slate-600 dark:text-slate-400">
                  I&apos;m open to full-stack development opportunities, IT
                  support roles, and business technology projects that combine
                  practical problem solving with clean software delivery.
                </p>
              </div>

              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  whileHover={{ x: 8 }}
                  className="flex items-start gap-4 group cursor-pointer"
                >
                  <div className="p-3 rounded-lg glass-effect group-hover:glow-effect transition-all mt-1">
                    <Icon className="text-primary" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
                      {label}
                    </p>
                    <p className="text-lg font-semibold group-hover:text-primary transition-colors">
                      {value}
                    </p>
                  </div>
                </motion.a>
              ))}

              <div className="p-6 rounded-lg glass-effect border border-primary/20">
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  GitHub: github.com/munier-tech <br />
                  LinkedIn: Munir Yusuf <br />
                  Portfolio: munir-dev.vercel.app
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
