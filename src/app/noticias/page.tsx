import type { Metadata } from "next";
import Image from "next/image";
import AnimatedSection from "@/components/shared/AnimatedSection";
import SectionTitle from "@/components/shared/SectionTitle";
import NewsCard from "@/components/shared/NewsCard";
import noticias from "@/data/noticias.json";

export const metadata: Metadata = { title: "Notícias e Eventos" };

export default function NoticiasPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-64 flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1546519638405-a2a29edfb29d?w=1600&q=85"
          alt="Notícias do Colégio Evolução"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-brand-dark/80" />
        <div className="relative text-center text-white z-10 px-4">
          <p className="text-brand-accent text-sm font-semibold uppercase tracking-widest mb-3">Atualizações</p>
          <h1 className="text-4xl md:text-5xl font-bold">Notícias e Eventos</h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <AnimatedSection className="mb-12">
          <SectionTitle
            tag={`${noticias.length} publicações`}
            title="Todas as novidades"
            subtitle="Fique por dentro de tudo o que acontece no Colégio Evolução."
          />
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {noticias.map((item, i) => (
            <AnimatedSection key={item.slug} delay={i * 0.08}>
              <NewsCard item={item} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </>
  );
}
