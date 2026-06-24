import { useParams, Link } from "react-router-dom";
import { projects } from "../data/content";
import ScrollReveal from "../components/ui/ScrollReveal";
import { GlowCard } from "../components/ui/TiltCard";
import MagneticButton from "../components/ui/MagneticButton";
import { ArrowLeft, CheckCircle } from "lucide-react";

export default function ProjectDetailPage() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="pt-32 pb-24 text-center">
        <h1 className="text-2xl font-bold mb-4">Project not found</h1>
        <Link to="/projects" className="text-cyan hover:underline">Back to projects</Link>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-4xl mx-auto px-6">
        <Link to="/projects" className="inline-flex items-center gap-2 text-slate-400 hover:text-cyan mb-8 transition-colors">
          <ArrowLeft size={18} /> Back to Projects
        </Link>

        <ScrollReveal>
          <span className="text-cyan text-sm font-medium uppercase tracking-wider">{project.category}</span>
          <h1 className="text-4xl md:text-5xl font-bold mt-2 mb-4">{project.title}</h1>
          <p className="text-slate-400 text-lg mb-8">{project.tagline}</p>

          <div className={`h-64 rounded-2xl bg-gradient-to-br ${project.color} opacity-20 mb-10 flex items-center justify-center`}>
            <span className="text-8xl font-bold text-white/10">{project.title.charAt(0)}</span>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-3 gap-4 mb-10">
          {project.metrics.map((m) => (
            <GlowCard key={m.label} className="text-center !p-4">
              <div className="text-2xl font-bold gradient-text">{m.value}</div>
              <div className="text-slate-500 text-xs mt-1">{m.label}</div>
            </GlowCard>
          ))}
        </div>

        <ScrollReveal>
          <GlowCard className="mb-8">
            <h2 className="text-xl font-bold text-cyan mb-3">The Challenge</h2>
            <p className="text-slate-400 leading-relaxed">{project.challenge}</p>
          </GlowCard>
        </ScrollReveal>

        <ScrollReveal direction="right">
          <GlowCard className="mb-8">
            <h2 className="text-xl font-bold text-cyan mb-3">The Solution</h2>
            <p className="text-slate-400 leading-relaxed">{project.solution}</p>
          </GlowCard>
        </ScrollReveal>

        <ScrollReveal>
          <GlowCard className="mb-8">
            <h2 className="text-xl font-bold text-cyan mb-4">Key Features</h2>
            <ul className="grid md:grid-cols-2 gap-3">
              {project.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-slate-400 text-sm">
                  <CheckCircle size={16} className="text-electric shrink-0 mt-0.5" /> {f}
                </li>
              ))}
            </ul>
          </GlowCard>
        </ScrollReveal>

        {"objectives" in project && project.objectives && (
          <ScrollReveal>
            <GlowCard className="mb-8">
              <h2 className="text-xl font-bold text-cyan mb-4">Objectives</h2>
              <ul className="space-y-2">
                {project.objectives.map((o) => (
                  <li key={o} className="text-slate-400 text-sm flex items-start gap-2">
                    <CheckCircle size={16} className="text-purple shrink-0 mt-0.5" /> {o}
                  </li>
                ))}
              </ul>
            </GlowCard>
          </ScrollReveal>
        )}

        {"designProcess" in project && project.designProcess && (
          <ScrollReveal>
            <GlowCard className="mb-8">
              <h2 className="text-xl font-bold text-cyan mb-4">Design Process</h2>
              <div className="flex flex-wrap gap-3">
                {project.designProcess.map((step, i) => (
                  <div key={step} className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-electric/20 text-cyan text-sm flex items-center justify-center font-bold">{i + 1}</span>
                    <span className="text-slate-400 text-sm">{step}</span>
                  </div>
                ))}
              </div>
            </GlowCard>
          </ScrollReveal>
        )}

        {"roadmap" in project && project.roadmap && (
          <ScrollReveal>
            <GlowCard className="mb-8">
              <h2 className="text-xl font-bold text-cyan mb-4">Future Roadmap</h2>
              <div className="space-y-4">
                {project.roadmap.map((r) => (
                  <div key={r.item} className="flex items-start gap-4">
                    <span className="text-cyan font-bold text-sm shrink-0 w-20">{r.phase}</span>
                    <p className="text-slate-400 text-sm">{r.item}</p>
                  </div>
                ))}
              </div>
            </GlowCard>
          </ScrollReveal>
        )}

        <ScrollReveal>
          <GlowCard className="mb-8">
            <h2 className="text-xl font-bold text-cyan mb-3">Results</h2>
            <p className="text-slate-300">{project.results}</p>
          </GlowCard>
        </ScrollReveal>

        <ScrollReveal>
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4">Tech Stack</h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <span key={t} className="px-4 py-2 rounded-xl glass text-sm">{t}</span>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <MagneticButton href="/contact" variant="primary">
          Start a Similar Project
        </MagneticButton>
      </div>
    </div>
  );
}
