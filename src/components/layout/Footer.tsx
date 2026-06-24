import { Link } from "react-router-dom";
import { ArrowUp, Linkedin, Github, Mail } from "lucide-react";
import { footerLinks, personal } from "../../data/content";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubscribed(true);
  };

  return (
    <footer className="relative border-t border-white/10 bg-midnight/50">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <h3 className="text-xl font-bold gradient-text mb-4">Ahmed Wali</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Communication & Liaison Specialist bridging UK–Pakistan operations with AI automation and digital delivery expertise.
            </p>
            <div className="flex gap-3 mt-5">
              <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 glass rounded-lg hover:bg-white/10 transition-colors" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
              <a href={personal.github} target="_blank" rel="noopener noreferrer" className="p-2 glass rounded-lg hover:bg-white/10 transition-colors" aria-label="GitHub">
                <Github size={18} />
              </a>
              <a href={`mailto:${personal.email}`} className="p-2 glass rounded-lg hover:bg-white/10 transition-colors" aria-label="Email">
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {footerLinks.quick.map((l) => (
                <li key={l.path}>
                  <Link to={l.path} className="text-slate-400 hover:text-cyan text-sm transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              {footerLinks.services.slice(0, 5).map((l) => (
                <li key={l.path}>
                  <Link to={l.path} className="text-slate-400 hover:text-cyan text-sm transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Newsletter</h4>
            <p className="text-slate-400 text-sm mb-3">Get insights on operations, AI automation, and workflow design.</p>
            {subscribed ? (
              <p className="text-cyan text-sm">Thanks for subscribing!</p>
            ) : (
              <form onSubmit={handleNewsletter} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm focus:outline-none focus:border-electric"
                />
                <button type="submit" className="px-4 py-2 rounded-lg bg-electric text-sm font-medium hover:bg-electric/80 transition-colors">
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">© 2026 Ahmed Wali. All Rights Reserved.</p>
          <button
            type="button"
            onClick={scrollTop}
            className="flex items-center gap-2 text-slate-400 hover:text-cyan text-sm transition-colors group"
          >
            Back to top
            <span className="p-1.5 glass rounded-lg group-hover:bg-white/10 transition-colors">
              <ArrowUp size={16} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
