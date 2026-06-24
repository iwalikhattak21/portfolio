import { Link } from "react-router-dom";
import { projects } from "../data/content";
import SectionHeading from "../components/ui/SectionHeading";
import { StaggerContainer, StaggerItem } from "../components/ui/ScrollReveal";
import TiltCard, { GlowCard } from "../components/ui/TiltCard";
import { ArrowUpRight } from "lucide-react";

export default function ProjectsPage() {
  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          title="Projects"
          subtitle="Portfolio of AI automation, web development, and workflow design projects"
          align="center"
        />

        <StaggerContainer className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <StaggerItem key={project.id}>
              <Link to={`/projects/${project.id}`}>
                <TiltCard>
                  <GlowCard className="group cursor-pointer h-full">
                    <div className="flex items-start justify-between mb-4">
                      <span className="text-cyan text-xs font-medium uppercase tracking-wider">{project.category}</span>
                      <ArrowUpRight size={20} className="text-slate-500 group-hover:text-cyan transition-colors" />
                    </div>
                    <div className={`h-48 rounded-xl bg-gradient-to-br ${project.color} opacity-15 mb-4 relative overflow-hidden group-hover:opacity-25 transition-opacity`}>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-6xl font-bold text-white/10">{project.title.split(" ")[0]}</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-cyan transition-colors">{project.title}</h3>
                    <p className="text-slate-400 text-sm mb-4">{project.tagline}</p>
                    <div className="grid grid-cols-3 gap-3 mb-4">
                      {project.metrics.map((m) => (
                        <div key={m.label} className="text-center p-2 rounded-lg bg-white/5">
                          <div className="text-lg font-bold text-cyan">{m.value}</div>
                          <div className="text-slate-500 text-xs">{m.label}</div>
                        </div>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((t) => (
                        <span key={t} className="text-xs px-2 py-1 rounded-md bg-white/5 text-slate-400">{t}</span>
                      ))}
                    </div>
                  </GlowCard>
                </TiltCard>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </div>
  );
}
