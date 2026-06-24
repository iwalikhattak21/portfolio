import { stats } from "../../data/content";
import AnimatedCounter from "../ui/AnimatedCounter";
import { StaggerContainer, StaggerItem } from "../ui/ScrollReveal";

export default function Stats() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-electric/5 via-cyan/5 to-purple/5" />
      <div className="max-w-7xl mx-auto px-6 relative">
        <StaggerContainer className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {stats.map((stat) => (
            <StaggerItem key={stat.label}>
              <div className="glass rounded-2xl p-6 text-center hover:scale-105 transition-transform duration-300">
                <div className="text-3xl md:text-4xl font-bold gradient-text">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-slate-400 text-sm mt-2">{stat.label}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
