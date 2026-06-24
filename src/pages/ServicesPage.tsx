import { services, personal } from "../data/content";
import SectionHeading from "../components/ui/SectionHeading";
import ScrollReveal from "../components/ui/ScrollReveal";
import TiltCard, { GlowCard } from "../components/ui/TiltCard";
import MagneticButton from "../components/ui/MagneticButton";
import * as Icons from "lucide-react";
import { CheckCircle, ArrowRight } from "lucide-react";

export default function ServicesPage() {
  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          title="Services"
          subtitle="Comprehensive consulting for operations, automation, and digital transformation"
          align="center"
        />

        <div className="space-y-16">
          {services.map((service, i) => {
            const Icon = Icons[service.icon as keyof typeof Icons] as Icons.LucideIcon;
            return (
              <ScrollReveal key={service.id} direction={i % 2 === 0 ? "left" : "right"}>
                <div id={service.id} className="scroll-mt-28">
                  <TiltCard>
                    <GlowCard>
                      <div className="grid lg:grid-cols-12 gap-8">
                        <div className="lg:col-span-4">
                          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-electric/20 to-purple/20 flex items-center justify-center mb-4">
                            {Icon && <Icon size={28} className="text-cyan" />}
                          </div>
                          <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                          <p className="text-slate-400 leading-relaxed">{service.description}</p>
                        </div>
                        <div className="lg:col-span-4">
                          <h4 className="font-semibold text-cyan mb-3">Deliverables</h4>
                          <ul className="space-y-2">
                            {service.deliverables.map((d) => (
                              <li key={d} className="flex items-start gap-2 text-slate-400 text-sm">
                                <CheckCircle size={16} className="text-electric shrink-0 mt-0.5" /> {d}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="lg:col-span-4 flex flex-col justify-between">
                          <div>
                            <h4 className="font-semibold text-cyan mb-3">Technologies</h4>
                            <div className="flex flex-wrap gap-2 mb-6">
                              {service.technologies.map((t) => (
                                <span key={t} className="px-3 py-1 text-xs rounded-full bg-white/5 text-slate-300 border border-white/10">
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                          <MagneticButton href={personal.calendly} variant="primary">
                            Get Started <ArrowRight size={18} />
                          </MagneticButton>
                        </div>
                      </div>
                    </GlowCard>
                  </TiltCard>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal className="mt-20 text-center">
          <GlowCard className="max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold gradient-text mb-3">Ready to transform your operations?</h3>
            <p className="text-slate-400 mb-6">Book a free consultation to discuss your project requirements.</p>
            <MagneticButton href={personal.calendly} variant="primary">
              Book a Free Call
            </MagneticButton>
          </GlowCard>
        </ScrollReveal>
      </div>
    </div>
  );
}
