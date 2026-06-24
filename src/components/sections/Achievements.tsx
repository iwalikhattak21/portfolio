import { achievements } from "../../data/content";
import SectionHeading from "../ui/SectionHeading";
import { StaggerContainer, StaggerItem } from "../ui/ScrollReveal";
import TiltCard, { GlowCard } from "../ui/TiltCard";
import * as Icons from "lucide-react";

export default function Achievements() {
  return (
    <section className="py-24 md:py-32 bg-midnight/30">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading title="Key Achievements" subtitle="Measurable impact across operations, technology, and growth" align="center" />

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((item) => {
            const Icon = Icons[item.icon as keyof typeof Icons] as Icons.LucideIcon;
            return (
              <StaggerItem key={item.title}>
                <TiltCard>
                  <GlowCard className="h-full">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-electric/20 to-purple/20 flex items-center justify-center mb-4">
                      {Icon && <Icon size={24} className="text-cyan" />}
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                  </GlowCard>
                </TiltCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
