import { useState } from "react";
import { skillCategories } from "../../data/content";
import SectionHeading from "../ui/SectionHeading";
import ScrollReveal, { StaggerContainer, StaggerItem } from "../ui/ScrollReveal";
import SkillBar from "../ui/SkillBar";
import { GlowCard } from "../ui/TiltCard";
import * as Icons from "lucide-react";

export default function Skills() {
  const [active, setActive] = useState(0);
  const category = skillCategories[active];
  const Icon = Icons[category.icon as keyof typeof Icons] as Icons.LucideIcon;

  return (
    <section id="skills" className="py-24 md:py-32 bg-midnight/30">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading title="Skills & Technologies" subtitle="Interactive proficiency across leadership, operations, and technology" align="center" />

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {skillCategories.map((cat, i) => {
            const CatIcon = Icons[cat.icon as keyof typeof Icons] as Icons.LucideIcon;
            return (
              <button
                key={cat.name}
                type="button"
                onClick={() => setActive(i)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  active === i
                    ? "bg-gradient-to-r from-electric to-cyan text-white shadow-lg shadow-electric/20"
                    : "glass text-slate-400 hover:text-white"
                }`}
              >
                {CatIcon && <CatIcon size={16} />}
                {cat.name}
              </button>
            );
          })}
        </div>

        <ScrollReveal>
          <GlowCard className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              {Icon && (
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-electric/20 to-purple/20 flex items-center justify-center">
                  <Icon size={20} className="text-cyan" />
                </div>
              )}
              <h3 className="text-xl font-semibold">{category.name}</h3>
            </div>
            {category.skills.map((skill, i) => (
              <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={i * 0.1} />
            ))}
          </GlowCard>
        </ScrollReveal>

        <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
          {skillCategories.map((cat) => {
            const CatIcon = Icons[cat.icon as keyof typeof Icons] as Icons.LucideIcon;
            const avg = Math.round(cat.skills.reduce((s, sk) => s + sk.level, 0) / cat.skills.length);
            return (
              <StaggerItem key={cat.name}>
                <div className="glass rounded-xl p-4 text-center hover:bg-white/[0.08] transition-colors cursor-pointer" onClick={() => setActive(skillCategories.indexOf(cat))}>
                  {CatIcon && <CatIcon size={24} className="text-cyan mx-auto mb-2" />}
                  <p className="text-sm font-medium">{cat.name}</p>
                  <p className="text-cyan text-lg font-bold mt-1">{avg}%</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
