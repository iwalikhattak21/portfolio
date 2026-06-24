import { Link } from "react-router-dom";
import { projects } from "../../data/content";
import SectionHeading from "../ui/SectionHeading";
import { StaggerContainer, StaggerItem } from "../ui/ScrollReveal";
import TiltCard, { GlowCard } from "../ui/TiltCard";
import MagneticButton from "../ui/MagneticButton";
import { ArrowRight } from "lucide-react";

export default function ProjectsPreview() {
  const featured = projects.slice(0, 3);

  return (
    <section id="projects" className="py-24 md:py-32 bg-midnight/30">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading title="Featured Projects" subtitle="Case studies in AI automation, web development, and workflow design" align="center" />

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {featured.map((project) => (
            <StaggerItem key={project.id}>
              <Link to={`/projects/${project.id}`}>
                <TiltCard>
                  <GlowCard className="h-full group cursor-pointer">
                    <div className={`h-40 rounded-xl bg-gradient-to-br ${project.color} opacity-20 mb-4 relative overflow-hidden group-hover:opacity-30 transition-opacity`}>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-4xl font-bold text-white/20">{project.title.charAt(0)}</span>
                      </div>
                    </div>
                    <span className="text-cyan text-xs font-medium uppercase tracking-wider">{project.category}</span>
                    <h3 className="text-lg font-semibold mt-1 mb-2 group-hover:text-cyan transition-colors">{project.title}</h3>
                    <p className="text-slate-400 text-sm line-clamp-2">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {project.technologies.slice(0, 3).map((t) => (
                        <span key={t} className="text-xs px-2 py-1 rounded-md bg-white/5 text-slate-400">{t}</span>
                      ))}
                    </div>
                  </GlowCard>
                </TiltCard>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="text-center">
          <MagneticButton href="/projects" variant="primary">
            View All Projects <ArrowRight size={18} />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
