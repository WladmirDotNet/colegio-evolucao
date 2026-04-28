import Link from "next/link";
import AnimatedSection from "@/components/shared/AnimatedSection";
import SectionTitle from "@/components/shared/SectionTitle";
import NewsCard from "@/components/shared/NewsCard";
import noticias from "@/data/noticias.json";

export default function NewsPreview() {
  const latest = noticias.slice(0, 3);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12">
          <SectionTitle
            tag="Notícias e Eventos"
            title="Fique por dentro"
            subtitle="As últimas novidades do Colégio Evolução."
          />
          <Link
            href="/noticias"
            className="shrink-0 px-5 py-2 rounded-lg border-2 border-brand-dark text-brand-dark text-sm font-semibold hover:bg-brand-dark hover:text-white transition-colors"
          >
            Ver todas →
          </Link>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {latest.map((item, i) => (
            <AnimatedSection key={item.slug} delay={i * 0.1}>
              <NewsCard item={item} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
