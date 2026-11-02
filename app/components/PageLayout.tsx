import Navbar from "./Navbar";
import Footer from "./Footer";
import type { ReactNode } from "react";

export default function PageLayout({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-light dark:bg-dark overflow-hidden">
      <Navbar />
      <div className="pt-24">{children}</div>
      <Footer />
    </main>
  );
}
