import type { Metadata } from "next";
import Image from "next/image";
import AnimatedSection from "@/components/shared/AnimatedSection";
import SectionTitle from "@/components/shared/SectionTitle";
import EnrollmentCTA from "@/components/home/EnrollmentCTA";
import FounderStory from "@/components/sobre/FounderStory";

export const metadata: Metadata = { title: "Sobre a Escola" };

const valores = [
  "Ética e responsabilidade social",
  "Respeito à diversidade e à individualidade",
  "Inclusão e equidade educacional",
  "Compromisso com a aprendizagem e a qualidade do ensino",
  "Valorização da vida, da cultura e das experiências dos estudantes",
  "Gestão democrática e participação coletiva",
  "Solidariedade, diálogo e cultura da paz",
  "Inovação pedagógica e uso consciente das tecnologias",
  "Fortalecimento da parceria entre escola, família e comunidade",
];

export default function SobrePage() {
  return (
    <>
      {/* Hero interno */}
      <section className="relative h-64 md:h-80 flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1600&q=85"
          alt="Escola Evolução"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-brand-dark/85" />
        <div className="relative text-center text-white z-10 px-4">
          <p className="text-brand-accent text-sm font-semibold uppercase tracking-widest mb-3">Conheça a escola</p>
          <h1 className="text-4xl md:text-5xl font-bold">Sobre o Colégio Evolução</h1>
        </div>
      </section>

      {/* Nossa História */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <SectionTitle
                tag="Nossa História"
                title="Do reforço escolar a 400+ alunos"
              />
              <div className="space-y-4 text-gray-600 leading-relaxed mt-6">
                <p>
                  A Escola Evolução nasce do sonho, da coragem e da trajetória de vida do seu
                  fundador, <strong className="text-brand-dark">Eduardo Francisco Souza das Chagas</strong>,
                  filho da comunidade de Pirangi do Norte. Sua origem está diretamente ligada a um
                  simples — porém transformador — reforço escolar, que começou de forma modesta
                  com poucos alunos e recursos limitados.
                </p>
                <p>
                  Em <strong className="text-brand-dark">2022</strong>, fundada na casa da mãe do
                  fundador, a escola já apresentava crescimento significativo, passando de cerca
                  de 30 para quase 50 alunos em poucos meses. Com o aumento da demanda e a
                  confiança da comunidade, a escola foi transferida para um espaço maior e mais
                  adequado.
                </p>
                <p>
                  Desde então, o crescimento tem sido contínuo e consistente: ultrapassando 100
                  alunos em 2023, mais de 200 em 2024, mais de 300 em 2025 e alcançando, em 2026,
                  a marca de <strong className="text-brand-dark">mais de 400 estudantes matriculados</strong>.
                  Hoje a escola atende à Educação Infantil, ao Ensino Fundamental I e II, ao Ensino
                  Médio e ao curso preparatório APROVA EVOLUÇÃO para o IFRN.
                </p>
                <p>
                  Mais do que números, a Escola Evolução representa um projeto educativo
                  comprometido com a transformação social — uma escola privada com características
                  populares, que busca garantir oportunidades reais de aprendizagem e crescimento
                  para sua comunidade.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.15}>
              <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1503676382389-4809596d5290?w=800&q=85"
                  alt="Alunos em sala de aula"
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-brand-dark/90 to-transparent p-6">
                  <p className="text-white font-semibold text-lg">Fundada em 2022</p>
                  <p className="text-brand-accent text-sm">Pirangi do Norte — Parnamirim/RN</p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* História do Fundador */}
      <FounderStory />

      {/* Missão, Visão e Valores */}
      <section className="py-20 bg-brand-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-14 text-center">
            <SectionTitle
              tag="Identidade Institucional"
              title="Missão, Visão e Valores"
              centered
            />
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <AnimatedSection>
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 h-full">
                <span className="text-4xl mb-5 block">🎯</span>
                <h3 className="font-bold text-brand-dark text-xl mb-3">Missão</h3>
                <p className="text-gray-600 leading-relaxed">
                  Educar com excelência, ética e inovação, promovendo o desenvolvimento integral
                  do ser humano por meio de práticas pedagógicas que valorizem o conhecimento, a
                  criatividade, a cidadania e a formação de valores.
                </p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 h-full">
                <span className="text-4xl mb-5 block">🔭</span>
                <h3 className="font-bold text-brand-dark text-xl mb-3">Visão</h3>
                <p className="text-gray-600 leading-relaxed">
                  Ser reconhecida como uma escola de referência na formação de cidadãos críticos,
                  autônomos e solidários, comprometidos com a transformação da sociedade.
                </p>
              </div>
            </AnimatedSection>
          </div>

          <AnimatedSection delay={0.15}>
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-5">
                <span className="text-4xl">💎</span>
                <h3 className="font-bold text-brand-dark text-xl">Nossos Valores</h3>
              </div>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
                {valores.map((v) => (
                  <li key={v} className="flex items-start gap-3 text-gray-600">
                    <svg className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-sm leading-relaxed">{v}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Proposta Pedagógica */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection delay={0.1}>
              <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=85"
                  alt="Proposta pedagógica"
                  fill
                  className="object-cover"
                />
              </div>
            </AnimatedSection>

            <AnimatedSection>
              <SectionTitle
                tag="Proposta Pedagógica"
                title="Abordagem sociointeracionista"
              />
              <div className="space-y-4 text-gray-600 leading-relaxed mt-6">
                <p>
                  A proposta pedagógica do Colégio Evolução fundamenta-se na abordagem
                  <strong className="text-brand-dark"> sociointeracionista</strong>, integrando
                  princípios construtivistas e <strong className="text-brand-dark">metodologias ativas</strong>,
                  com foco na aprendizagem significativa.
                </p>
                <p>
                  O acompanhamento pedagógico contínuo, com avaliação diagnóstica e intervenções
                  sistemáticas, garante o desenvolvimento integral dos estudantes em suas dimensões
                  cognitivas, socioemocionais e culturais.
                </p>
                <p>
                  Soma-se a isso um <strong className="text-brand-dark">trabalho inclusivo consistente
                  com crianças atípicas</strong>, por meio de práticas pedagógicas adaptadas,
                  atendimento educacional especializado (AEE) e respeito às singularidades de cada
                  estudante.
                </p>
                <p>
                  Mais do que ensinar conteúdos, queremos preparar cada aluno para conquistar o
                  mundo, sem perder suas raízes e sua identidade.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <EnrollmentCTA />
    </>
  );
}
