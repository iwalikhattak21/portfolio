import ScrollReveal from "./ScrollReveal";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export default function SectionHeading({ title, subtitle, align = "left" }: SectionHeadingProps) {
  return (
    <ScrollReveal direction="up" className={`mb-12 ${align === "center" ? "text-center" : ""}`}>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold gradient-text mb-4">{title}</h2>
      {subtitle && <p className="text-slate-400 text-lg max-w-2xl mx-auto">{subtitle}</p>}
      <div className={`mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-electric to-purple ${align === "center" ? "mx-auto" : ""}`} />
    </ScrollReveal>
  );
}
