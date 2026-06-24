import { about, journey } from "../../data/content";
import SectionHeading from "../ui/SectionHeading";
import ScrollReveal, { StaggerContainer, StaggerItem } from "../ui/ScrollReveal";
import { GlowCard } from "../ui/TiltCard";
import { CheckCircle } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading title="About Me" subtitle="Operations specialist, workflow architect, and AI automation consultant" />

        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <ScrollReveal direction="left">
            <h3 className="text-xl font-semibold mb-4 text-white">Professional Summary</h3>
            {about.summary.map((p, i) => (
              <p key={i} className="text-slate-400 leading-relaxed mb-4">{p}</p>
            ))}
          </ScrollReveal>

          <ScrollReveal direction="right">
            <h3 className="text-xl font-semibold mb-4 text-white">Why Work With Me</h3>
            <ul className="space-y-3">
              {about.whyWorkWithMe.map((item) => (
                <li key={item} className="flex items-start gap-3 text-slate-400">
                  <CheckCircle size={18} className="text-cyan shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>

        <ScrollReveal>
          <h3 className="text-2xl font-bold gradient-text mb-8">My Journey</h3>
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-electric via-cyan to-purple md:-translate-x-px" />
            <div className="space-y-10">
              {journey.map((item, i) => (
                <ScrollReveal key={item.year} direction={i % 2 === 0 ? "left" : "right"} delay={i * 0.1}>
                  <div className={`relative flex items-center gap-6 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                    <div className="hidden md:block md:w-1/2" />
                    <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-cyan rounded-full -translate-x-1/2 ring-4 ring-navy z-10" />
                    <div className="ml-10 md:ml-0 md:w-1/2">
                      <GlowCard>
                        <span className="text-cyan font-bold text-sm">{item.year}</span>
                        <h4 className="text-lg font-semibold mt-1">{item.title}</h4>
                        <p className="text-slate-400 text-sm mt-2">{item.desc}</p>
                      </GlowCard>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-20 grid md:grid-cols-2 gap-12">
          <ScrollReveal direction="left">
            <h3 className="text-xl font-semibold mb-6">Personal Values</h3>
            <StaggerContainer className="grid gap-4">
              {about.values.map((v) => (
                <StaggerItem key={v.title}>
                  <GlowCard>
                    <h4 className="font-semibold text-cyan mb-1">{v.title}</h4>
                    <p className="text-slate-400 text-sm">{v.desc}</p>
                  </GlowCard>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <h3 className="text-xl font-semibold mb-6">Work Philosophy</h3>
            <GlowCard className="h-full flex items-center">
              <p className="text-slate-300 text-lg leading-relaxed italic">&ldquo;{about.philosophy}&rdquo;</p>
            </GlowCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
