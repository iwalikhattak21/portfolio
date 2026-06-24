import { useState } from "react";
import { experience } from "../../data/content";
import SectionHeading from "../ui/SectionHeading";
import ScrollReveal from "../ui/ScrollReveal";
import { GlowCard } from "../ui/TiltCard";
import { ChevronDown, Users, Building2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Experience() {
  const [active, setActive] = useState(0);

  return (
    <section id="experience" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading title="Professional Experience" subtitle="Interactive timeline of roles, impact, and growth" />

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-3">
            {experience.map((exp, i) => (
              <ScrollReveal key={exp.id} delay={i * 0.1}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  className={`w-full text-left p-5 rounded-2xl transition-all duration-300 ${
                    active === i ? "glass border-electric/50 shadow-lg shadow-electric/10" : "hover:bg-white/5"
                  }`}
                >
                  <span className="text-cyan text-sm font-medium">{exp.period}</span>
                  <h3 className="font-semibold mt-1">{exp.role}</h3>
                  <p className="text-slate-400 text-sm">{exp.company}</p>
                </button>
              </ScrollReveal>
            ))}
          </div>

          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={experience[active].id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <GlowCard>
                  <div className="flex flex-wrap gap-4 mb-6">
                    <span className="flex items-center gap-2 text-sm text-slate-400">
                      <Users size={16} className="text-cyan" /> Team: {experience[active].teamSize}
                    </span>
                    <span className="flex items-center gap-2 text-sm text-slate-400">
                      <Building2 size={16} className="text-cyan" /> {experience[active].industries.join(", ")}
                    </span>
                  </div>

                  <p className="text-slate-300 mb-6">{experience[active].summary}</p>

                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <h4 className="font-semibold text-cyan mb-3">Responsibilities</h4>
                      <ul className="space-y-2">
                        {experience[active].responsibilities.map((r) => (
                          <li key={r} className="text-slate-400 text-sm flex items-start gap-2">
                            <ChevronDown size={14} className="text-electric shrink-0 mt-0.5 rotate-[-90deg]" /> {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-cyan mb-3">Achievements</h4>
                      <ul className="space-y-2">
                        {experience[active].achievements.map((a) => (
                          <li key={a} className="text-slate-400 text-sm flex items-start gap-2">
                            <ChevronDown size={14} className="text-purple shrink-0 mt-0.5 rotate-[-90deg]" /> {a}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {experience[active].metrics.map((m) => (
                      <div key={m.label} className="text-center p-3 rounded-xl bg-white/5">
                        <div className="text-2xl font-bold gradient-text">{m.value}</div>
                        <div className="text-slate-500 text-xs mt-1">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  <div>
                    <h4 className="font-semibold text-sm mb-2">Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {experience[active].technologies.map((t) => (
                        <span key={t} className="px-3 py-1 text-xs rounded-full bg-electric/10 text-cyan border border-electric/20">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </GlowCard>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
