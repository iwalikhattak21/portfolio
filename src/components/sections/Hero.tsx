import { motion } from "framer-motion";
import { MapPin, Circle, Download, ArrowRight, Calendar, Mail, Linkedin, Github } from "lucide-react";
import { personal, titleRotation, heroStats } from "../../data/content";
import ParticleBackground, { GradientOrbs } from "../ui/ParticleBackground";
import TypingRotator from "../ui/TypingRotator";
import MagneticButton from "../ui/MagneticButton";
import AnimatedCounter from "../ui/AnimatedCounter";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      <ParticleBackground />
      <GradientOrbs />

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="flex items-center gap-2 text-sm text-slate-400">
                <MapPin size={14} className="text-cyan" /> {personal.location}
              </span>
              <span className="flex items-center gap-1.5 text-sm text-emerald-400 glass px-3 py-1 rounded-full">
                <Circle size={8} fill="currentColor" /> {personal.availability}
              </span>
            </div>

            <motion.h1
              className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {personal.firstName}{" "}
              <span className="gradient-text">{personal.lastName}</span>
            </motion.h1>

            <motion.div
              className="text-xl md:text-2xl text-slate-300 mb-6 h-[2.5em]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <TypingRotator titles={titleRotation} />
            </motion.div>

            <motion.p
              className="text-slate-400 text-lg leading-relaxed max-w-xl mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Bridging UK–Pakistan operations, architecting workflows, and building AI-powered solutions for modern businesses.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-3 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <MagneticButton href={personal.cvUrl} variant="primary">
                <Download size={18} /> Download CV
              </MagneticButton>
              <MagneticButton href="/projects" variant="secondary">
                View Projects <ArrowRight size={18} />
              </MagneticButton>
              <MagneticButton href={personal.calendly} variant="secondary">
                <Calendar size={18} /> Book a Call
              </MagneticButton>
              <Link to="/contact">
                <MagneticButton variant="ghost">
                  <Mail size={18} /> Contact Me
                </MagneticButton>
              </Link>
            </motion.div>

            <div className="flex gap-4">
              <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan transition-colors" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href={personal.github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan transition-colors" aria-label="GitHub">
                <Github size={20} />
              </a>
              <a href={`mailto:${personal.email}`} className="text-slate-400 hover:text-cyan transition-colors" aria-label="Email">
                <Mail size={20} />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-electric via-cyan to-purple rounded-3xl blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-500" />
              <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-3xl glass glow-border overflow-hidden flex items-center justify-center">
                <div className="w-full h-full bg-gradient-to-br from-midnight to-navy flex items-center justify-center">
                  <span className="text-8xl font-bold gradient-text select-none">AW</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="absolute -bottom-4 -right-4 glass px-4 py-2 rounded-xl">
                <span className="text-cyan font-bold text-2xl">
                  <AnimatedCounter value={personal.yearsExperience} suffix="+" />
                </span>
                <span className="text-slate-400 text-sm block">Years Experience</span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          {heroStats.map((stat) => (
            <div key={stat.label} className="glass rounded-2xl p-6 text-center hover:bg-white/[0.08] transition-colors">
              <h3 className="text-3xl md:text-4xl font-bold text-cyan mb-1">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </h3>
              <p className="text-slate-400 text-sm">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
