import type { Metadata } from "next";
import Image from "next/image";
import AnimatedSection from "@/components/shared/AnimatedSection";
import SectionTitle from "@/components/shared/SectionTitle";
import TeamCard from "@/components/shared/TeamCard";
import equipe from "@/data/equipe.json";

export const metadata: Metadata = { title: "Nossa Equipe" };

interface Section {
  key: string;
  tag: string;
  title: string;
  subtitle: string;
}

const sections: Section[] = [
  {
    key: "coordenacao",
    tag: "Gestão",
    title: "Coordenação",
    subtitle: "Liderança comprometida com a excelência pedagógica e o bem-estar de toda a comunidade escolar.",
  },
  {
    key: "infantil",
    tag: "Educação Infantil",
    title: "Professoras da Educação Infantil",
    subtitle: "Profissionais que acolhem e cuidam das nossas crianças nos primeiros passos da vida escolar.",
  },
  {
    key: "fundamental1",
    tag: "Ensino Fundamental I",
    title: "Professores do 1º ao 5º Ano",
    subtitle: "Educadores dedicados à alfabetização e à formação dos alunos do Fundamental I.",
  },
  {
    key: "fundamental2",
    tag: "Ensino Fundamental II",
    title: "Professores por Disciplina",
    subtitle: "Equipe especializada conduzindo cada área do conhecimento com paixão e profundidade.",
  },
  {
    key: "aee",
    tag: "Inclusão",
    title: "Atendimento Educacional Especializado",
    subtitle: "Profissional dedicada ao acompanhamento individualizado e à inclusão de todos os alunos.",
  },
  {
    key: "auxiliar",
    tag: "Apoio Pedagógico",
    title: "Auxiliares de Sala",
    subtitle: "Equipe que apoia o trabalho em sala, garantindo uma rotina acolhedora e organizada.",
  },
  {
    key: "apoio",
    tag: "Apoio",
    title: "Apoio Escolar",
    subtitle: "Profissionais que mantêm o dia a dia da escola fluindo com cuidado e atenção.",
  },
  {
    key: "bem-estar",
    tag: "Cuidado",
    title: "Bem-Estar",
    subtitle: "Equipe que zela pela segurança, conforto e bem-estar de toda a comunidade escolar.",
  },
];

export default function EquipePage() {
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
          <p className="text-brand-accent text-sm font-semibold uppercase tracking-widest mb-3">
            Pessoas incríveis
          </p>
          <h1 className="text-4xl md:text-5xl font-bold">Nossa Equipe</h1>
          <p className="text-white/80 mt-3 max-w-2xl mx-auto">
            Conheça os profissionais que fazem do Colégio Evolução um lugar
            especial todos os dias.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-20">
        {sections.map((section) => {
          const membros = equipe.filter((m) => m.categoria === section.key);
          if (membros.length === 0) return null;

          return (
            <div key={section.key}>
              <AnimatedSection className="mb-12">
                <SectionTitle
                  tag={section.tag}
                  title={section.title}
                  subtitle={section.subtitle}
                />
              </AnimatedSection>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {membros.map((m, i) => (
                  <AnimatedSection key={m.id} delay={i * 0.06}>
                    <TeamCard member={m} />
                  </AnimatedSection>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
