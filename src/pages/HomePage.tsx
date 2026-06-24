import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Achievements from "../components/sections/Achievements";
import Experience from "../components/sections/Experience";
import Skills from "../components/sections/Skills";
import ServicesPreview from "../components/sections/ServicesPreview";
import ProjectsPreview from "../components/sections/ProjectsPreview";
import Stats from "../components/sections/Stats";
import Testimonials from "../components/sections/Testimonials";
import Certifications from "../components/sections/Certifications";
import Leadership from "../components/sections/Leadership";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = mainRef.current?.querySelectorAll("section");
    sections?.forEach((section) => {
      gsap.fromTo(
        section,
        { opacity: 0.8 },
        {
          opacity: 1,
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            end: "top 50%",
            scrub: 1,
          },
        }
      );
    });
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <div ref={mainRef}>
      <Hero />
      <About />
      <Achievements />
      <Experience />
      <Skills />
      <Stats />
      <ServicesPreview />
      <ProjectsPreview />
      <Testimonials />
      <Certifications />
      <Leadership />
    </div>
  );
}
