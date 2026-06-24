import { Link } from "react-router-dom";
import { services } from "../../data/content";
import SectionHeading from "../ui/SectionHeading";
import { StaggerContainer, StaggerItem } from "../ui/ScrollReveal";
import TiltCard, { GlowCard } from "../ui/TiltCard";
import MagneticButton from "../ui/MagneticButton";
import * as Icons from "lucide-react";
import { ArrowRight } from "lucide-react";

export default function ServicesPreview() {
  return (
    <section id="services" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading title="Services" subtitle="End-to-end consulting for operations, automation, and digital delivery" align="center" />

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {services.map((service) => {
            const Icon = Icons[service.icon as keyof typeof Icons] as Icons.LucideIcon;
            return (
              <StaggerItem key={service.id}>
                <TiltCard>
                  <GlowCard className="h-full">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-electric/20 to-purple/20 flex items-center justify-center mb-4">
                      {Icon && <Icon size={24} className="text-cyan" />}
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                    <p className="text-slate-400 text-sm mb-4 line-clamp-3">{service.description}</p>
                    <Link to={`/services#${service.id}`} className="text-cyan text-sm hover:underline inline-flex items-center gap-1">
                      Learn more <ArrowRight size={14} />
                    </Link>
                  </GlowCard>
                </TiltCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <div className="text-center">
          <MagneticButton href="/services" variant="primary">
            Explore All Services <ArrowRight size={18} />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
