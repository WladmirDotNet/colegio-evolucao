import type { Metadata } from "next";
import Image from "next/image";
import AnimatedSection from "@/components/shared/AnimatedSection";
import SectionTitle from "@/components/shared/SectionTitle";
import EnrollmentCTA from "@/components/home/EnrollmentCTA";

export const metadata: Metadata = { title: "Infraestrutura" };

const espacosPredioPrincipal = [
  { icon: "🏫", titulo: "13 Salas de Aula", descricao: "Todas climatizadas e equipadas, distribuídas por etapa de ensino" },
  { icon: "📚", titulo: "Biblioteca", descricao: "Acervo diversificado para incentivar a leitura e a pesquisa" },
  { icon: "🌟", titulo: "Sala de AEE", descricao: "Atendimento Educacional Especializado para crianças atípicas" },
  { icon: "🎪", titulo: "Pátio Coberto", descricao: "Espaço amplo para atividades coletivas e recreação" },
  { icon: "🛝", titulo: "Playground", descricao: "Parquinho dedicado às atividades recreativas das crianças" },
  { icon: "👩‍🏫", titulo: "Sala dos Professores", descricao: "Ambiente para preparação de aulas e descanso da equipe" },
  { icon: "📋", titulo: "Direção e Coordenação", descricao: "Salas de gestão pedagógica e administrativa" },
  { icon: "🍽️", titulo: "Cantina", descricao: "Cantina escolar para o lanche dos alunos" },
  { icon: "♿", titulo: "Acessibilidade", descricao: "Banheiros adaptados para pessoas com deficiência" },
  { icon: "🌅", titulo: "Sala Integral", descricao: "Espaço dedicado aos alunos do turno integral" },
  { icon: "🛏️", titulo: "Dormitório Integral", descricao: "Espaço de descanso para os estudantes do turno integral" },
];

const espacosPredioApoio = [
  { icon: "🏫", titulo: "6 Salas Adicionais", descricao: "Salas extras para ampliação das possibilidades pedagógicas" },
  { icon: "🏊", titulo: "Piscina", descricao: "Aulas de natação e atividades pedagógicas complementares" },
];

export default function InfraestruturaPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-64 md:h-80 flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1600&q=85"
          alt="Infraestrutura do Colégio Evolução"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-brand-dark/85" />
        <div className="relative text-center text-white z-10 px-4">
          <p className="text-brand-accent text-sm font-semibold uppercase tracking-widest mb-3">
            Espaços que inspiram
          </p>
          <h1 className="text-4xl md:text-5xl font-bold">Nossa Infraestrutura</h1>
          <p className="text-white/70 text-base mt-3 max-w-xl mx-auto">
            2 prédios integrados, 19 salas climatizadas e espaços pensados para o bem-estar de toda a comunidade escolar.
          </p>
        </div>
      </section>

      {/* Stats rápidos */}
      <section className="bg-brand-accent py-10">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <p className="text-4xl font-bold text-brand-dark">2</p>
            <p className="text-brand-dark/70 text-sm font-medium">Prédios</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-brand-dark">19</p>
            <p className="text-brand-dark/70 text-sm font-medium">Salas climatizadas</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-brand-dark">1</p>
            <p className="text-brand-dark/70 text-sm font-medium">Piscina</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-brand-dark">100%</p>
            <p className="text-brand-dark/70 text-sm font-medium">Acessibilidade</p>
          </div>
        </div>
      </section>

      {/* Prédio Principal */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 rounded-full bg-brand-light text-brand-dark text-xs font-bold uppercase tracking-wider">
                🏛️ Prédio Principal
              </span>
            </div>
            <SectionTitle
              tag=""
              title="Centro pedagógico da escola"
              subtitle="13 salas de aula climatizadas — sendo 1 destinada ao ensino integral, 1 dormitório, 4 voltadas à Educação Infantil e 7 ao Fundamental I, II e Ensino Médio — além de espaços pedagógicos e de convivência."
            />
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {espacosPredioPrincipal.map((esp, i) => (
              <AnimatedSection key={esp.titulo} delay={i * 0.04}>
                <div className="p-5 rounded-2xl bg-brand-gray border border-gray-100 hover:border-brand-accent hover:shadow-md transition-all h-full">
                  <span className="text-3xl mb-3 block">{esp.icon}</span>
                  <h3 className="font-bold text-brand-dark text-sm mb-2 leading-tight">{esp.titulo}</h3>
                  <p className="text-gray-600 text-xs leading-relaxed">{esp.descricao}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Prédio de Apoio */}
      <section className="py-20 bg-gradient-to-br from-brand-dark to-brand-dark-2 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-brand-accent/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-brand-accent/10 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 rounded-full bg-brand-accent/20 border border-brand-accent/40 text-brand-accent text-xs font-bold uppercase tracking-wider">
                🏢 Prédio de Apoio
              </span>
            </div>
            <SectionTitle
              tag=""
              title="Expansão pedagógica e esportiva"
              subtitle="Um segundo prédio que amplia nossas possibilidades pedagógicas, com salas adicionais e espaço aquático exclusivo."
              light
            />
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {espacosPredioApoio.map((esp, i) => (
              <AnimatedSection key={esp.titulo} delay={i * 0.1}>
                <div className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all">
                  <span className="text-5xl mb-5 block">{esp.icon}</span>
                  <h3 className="font-bold text-white text-xl mb-3">{esp.titulo}</h3>
                  <p className="text-white/70 leading-relaxed">{esp.descricao}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Destaque piscina */}
          <AnimatedSection delay={0.2} className="mt-10">
            <div className="p-6 rounded-2xl bg-brand-accent/10 border border-brand-accent/30 text-center">
              <p className="text-brand-accent text-sm font-bold uppercase tracking-widest mb-2">
                💧 Diferencial Único
              </p>
              <p className="text-white text-lg font-medium">
                Somos uma das poucas escolas de Pirangi do Norte com{" "}
                <span className="text-brand-accent font-bold">piscina própria</span>{" "}
                para aulas de natação e atividades pedagógicas.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Compromisso */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <AnimatedSection>
            <p className="text-brand-accent text-xs font-bold uppercase tracking-widest mb-3">
              Nosso Compromisso
            </p>
            <p className="text-2xl md:text-3xl font-bold text-brand-dark leading-tight">
              Uma estrutura planejada para garantir{" "}
              <span className="text-brand-accent-2">conforto, segurança</span> e{" "}
              <span className="text-brand-accent-2">qualidade</span> no processo de ensino e aprendizagem.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <EnrollmentCTA />
    </>
  );
}
