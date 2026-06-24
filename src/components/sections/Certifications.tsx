import { education, futureLearning } from "../../data/content";
import SectionHeading from "../ui/SectionHeading";
import ScrollReveal, { StaggerContainer, StaggerItem } from "../ui/ScrollReveal";
import { GlowCard } from "../ui/TiltCard";
import { GraduationCap, Award, Target } from "lucide-react";

export default function Certifications() {
  return (
    <section id="education" className="py-24 md:py-32 bg-midnight/30">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading title="Education & Certifications" subtitle="Academic foundation and continuous professional development" />

        <StaggerContainer className="grid md:grid-cols-3 gap-6 mb-12">
          {education.map((edu, i) => (
            <StaggerItem key={edu.title}>
              <GlowCard className="h-full">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-electric/20 to-purple/20 flex items-center justify-center mb-4">
                  {i === 0 ? <GraduationCap size={20} className="text-cyan" /> : <Award size={20} className="text-cyan" />}
                </div>
                <span className="text-cyan text-sm">{edu.period}</span>
                <h3 className="text-lg font-semibold mt-1 mb-2">{edu.title}</h3>
                <p className="text-slate-400 text-sm mb-2">{edu.institution}</p>
                <p className="text-slate-500 text-sm">{edu.description}</p>
              </GlowCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <ScrollReveal>
          <GlowCard>
            <div className="flex items-center gap-3 mb-4">
              <Target size={20} className="text-purple" />
              <h3 className="text-lg font-semibold">Future Learning Goals</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {futureLearning.map((goal) => (
                <span key={goal} className="px-4 py-2 rounded-full glass text-sm text-slate-300">
                  {goal}
                </span>
              ))}
            </div>
          </GlowCard>
        </ScrollReveal>
      </div>
    </section>
  );
}
