interface SectionTitleProps {
  tag?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionTitle({ tag, title, subtitle, centered = false, light = false }: SectionTitleProps) {
  return (
    <div className={centered ? "text-center" : ""}>
      {tag && (
        <span className={`inline-block text-xs font-bold tracking-widest uppercase mb-3 ${light ? "text-brand-accent" : "text-brand-accent"}`}>
          {tag}
        </span>
      )}
      <h2 className={`text-3xl md:text-4xl font-bold mb-4 leading-tight ${light ? "text-white" : "text-brand-dark"}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-base md:text-lg leading-relaxed max-w-2xl ${centered ? "mx-auto" : ""} ${light ? "text-white/70" : "text-gray-600"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
