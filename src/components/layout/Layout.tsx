import { type ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollProgress from "./ScrollProgress";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen">
      <div className="noise-overlay fixed inset-0 z-[1]" aria-hidden="true" />
      <ScrollProgress />
      <Navbar />
      <main className="relative z-[2]">{children}</main>
      <Footer />
    </div>
  );
}
