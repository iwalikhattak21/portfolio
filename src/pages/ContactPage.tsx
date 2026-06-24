import { useState } from "react";
import { personal } from "../data/content";
import SectionHeading from "../components/ui/SectionHeading";
import ScrollReveal from "../components/ui/ScrollReveal";
import { GlowCard } from "../components/ui/TiltCard";
import MagneticButton from "../components/ui/MagneticButton";
import { MapPin, Mail, Phone, Linkedin, Github, Calendar, Send, CheckCircle } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSent(true);
    setLoading(false);
    setForm({ name: "", email: "", company: "", message: "" });
  };

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading title="Contact" subtitle="Let's discuss your next project or operational challenge" align="center" />

        <div className="grid lg:grid-cols-2 gap-12">
          <ScrollReveal direction="left">
            <GlowCard>
              {sent ? (
                <div className="text-center py-12">
                  <CheckCircle size={48} className="text-emerald-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
                  <p className="text-slate-400">Thank you for reaching out. I'll get back to you within 24 hours.</p>
                  <button type="button" onClick={() => setSent(false)} className="text-cyan text-sm mt-4 hover:underline">
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-sm text-slate-400 mb-1.5">Name</label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:border-electric transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm text-slate-400 mb-1.5">Email</label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:border-electric transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-sm text-slate-400 mb-1.5">Company</label>
                    <input
                      id="company"
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:border-electric transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm text-slate-400 mb-1.5">Message</label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:border-electric transition-colors resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium bg-gradient-to-r from-electric to-cyan text-white shadow-lg shadow-electric/25 hover:shadow-electric/40 transition-all disabled:opacity-50"
                  >
                    {loading ? "Sending..." : <><Send size={18} /> Send Message</>}
                  </button>
                </form>
              )}
            </GlowCard>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <div className="space-y-6">
              <GlowCard>
                <h3 className="text-lg font-semibold mb-4">Get in Touch</h3>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3 text-slate-400">
                    <MapPin size={18} className="text-cyan shrink-0" /> {personal.location}
                  </li>
                  <li>
                    <a href={`mailto:${personal.email}`} className="flex items-center gap-3 text-slate-400 hover:text-cyan transition-colors">
                      <Mail size={18} className="text-cyan shrink-0" /> {personal.email}
                    </a>
                  </li>
                  <li>
                    <a href={`tel:${personal.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-slate-400 hover:text-cyan transition-colors">
                      <Phone size={18} className="text-cyan shrink-0" /> {personal.phone}
                    </a>
                  </li>
                </ul>
              </GlowCard>

              <GlowCard>
                <h3 className="text-lg font-semibold mb-4">Connect</h3>
                <div className="flex gap-3">
                  <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 glass rounded-xl hover:bg-white/10 transition-colors" aria-label="LinkedIn">
                    <Linkedin size={20} />
                  </a>
                  <a href={personal.github} target="_blank" rel="noopener noreferrer" className="p-3 glass rounded-xl hover:bg-white/10 transition-colors" aria-label="GitHub">
                    <Github size={20} />
                  </a>
                  <a href={`mailto:${personal.email}`} className="p-3 glass rounded-xl hover:bg-white/10 transition-colors" aria-label="Email">
                    <Mail size={20} />
                  </a>
                </div>
              </GlowCard>

              <GlowCard>
                <h3 className="text-lg font-semibold mb-2">Schedule a Call</h3>
                <p className="text-slate-400 text-sm mb-4">Book a 30-minute consultation via Calendly.</p>
                <MagneticButton href={personal.calendly} variant="primary">
                  <Calendar size={18} /> Book on Calendly
                </MagneticButton>
              </GlowCard>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
