import type { Metadata } from "next";
import Image from "next/image";
import AnimatedSection from "@/components/shared/AnimatedSection";
import SectionTitle from "@/components/shared/SectionTitle";
import TeamCard from "@/components/shared/TeamCard";
import equipe from "@/data/equipe.json";

export const metadata: Metadata = { title: "Nossa Equipe" };

export default function EquipePage() {
  const direcao = equipe.filter((m) => m.cargo === "Diretora" || m.cargo === "Coordenador Pedagógico");
  const professores = equipe.filter((m) => m.cargo === "Professor" || m.cargo === "Professora");

  return (
    <>
      {/* Hero */}
      <section className="relative h-64 md:h-80 flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1600&q=85"
          alt="Equipe do Colégio Evolução"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-brand-dark/80" />
        <div className="relative text-center text-white z-10 px-4">
          <p className="text-brand-accent text-sm font-semibold uppercase tracking-widest mb-3">Pessoas incríveis</p>
          <h1 className="text-4xl md:text-5xl font-bold">Nossa Equipe</h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Direção */}
        <AnimatedSection className="mb-12">
          <SectionTitle
            tag="Gestão"
            title="Direção e Coordenação"
            subtitle="Lideranças comprometidas com a excelência e o bem-estar de toda a comunidade escolar."
          />
        </AnimatedSection>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20 max-w-2xl">
          {direcao.map((m, i) => (
            <AnimatedSection key={m.id} delay={i * 0.1}>
              <TeamCard member={m} />
            </AnimatedSection>
          ))}
        </div>

        {/* Professores */}
        <AnimatedSection className="mb-12">
          <SectionTitle
            tag="Corpo Docente"
            title="Nossos Professores"
            subtitle="Profissionais apaixonados pelo que fazem, dedicados a inspirar cada aluno todos os dias."
          />
        </AnimatedSection>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {professores.map((m, i) => (
            <AnimatedSection key={m.id} delay={i * 0.08}>
              <TeamCard member={m} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </>
  );
}
