import { leadershipTopics } from "../../data/content";
import SectionHeading from "../ui/SectionHeading";
import { StaggerContainer, StaggerItem } from "../ui/ScrollReveal";
import TiltCard, { GlowCard } from "../ui/TiltCard";
import * as Icons from "lucide-react";

export default function Leadership() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading title="Leadership & Community" subtitle="Areas of expertise and thought leadership" align="center" />

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {leadershipTopics.map((topic) => {
            const Icon = Icons[topic.icon as keyof typeof Icons] as Icons.LucideIcon;
            return (
              <StaggerItem key={topic.title}>
                <TiltCard>
                  <GlowCard className="h-full">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-electric/20 to-cyan/20 flex items-center justify-center mb-4">
                      {Icon && <Icon size={24} className="text-cyan" />}
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{topic.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{topic.desc}</p>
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
