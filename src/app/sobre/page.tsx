import type { Metadata } from "next";
import Image from "next/image";
import AnimatedSection from "@/components/shared/AnimatedSection";
import SectionTitle from "@/components/shared/SectionTitle";
import EnrollmentCTA from "@/components/home/EnrollmentCTA";

export const metadata: Metadata = { title: "Sobre a Escola" };

const values = [
  {
    icon: "🎯",
    titulo: "Missão",
    texto:
      "Promover educação de excelência, formando cidadãos críticos, éticos e comprometidos com o mundo, por meio de metodologias inovadoras e de um ambiente acolhedor.",
  },
  {
    icon: "🔭",
    titulo: "Visão",
    texto:
      "Ser reconhecido como a escola de referência em Pirangi do Norte e região, pela qualidade de ensino, inovação pedagógica e pelo impacto positivo na vida de seus alunos.",
  },
  {
    icon: "💎",
    titulo: "Valores",
    texto:
      "Respeito, integridade, inovação, excelência, inclusão e amor ao próximo. Esses são os pilares que guiam cada decisão e ação em nossa comunidade escolar.",
  },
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
        <div className="absolute inset-0 bg-brand-dark/80" />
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
                title="Uma escola nascida com propósito"
                subtitle=""
              />
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Fundado em 2022, o Colégio Evolução nasceu do sonho de criar um espaço
                  educacional diferente — um lugar onde cada criança pudesse se desenvolver
                  com liberdade, segurança e estímulo constante.
                </p>
                <p>
                  Localizado no coração de Pirangi do Norte, às margens do Rio Grande do Norte,
                  nossa escola rapidamente se tornou referência na região pela qualidade de ensino
                  e pelo cuidado individualizado com cada aluno.
                </p>
                <p>
                  Em poucos anos de existência, já contamos com mais de 300 alunos matriculados,
                  do Ensino Infantil ao 9º ano, e uma equipe de professores especializados
                  comprometidos com a excelência pedagógica.
                </p>
                <p>
                  Nossa metodologia exclusiva integra o melhor das tradições pedagógicas com
                  práticas contemporâneas, preparando nossos alunos não apenas para os desafios
                  acadêmicos, mas para a vida.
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
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-brand-dark/80 to-transparent p-6">
                  <p className="text-white font-semibold text-lg">Fundados em 2022</p>
                  <p className="text-brand-accent text-sm">Pirangi do Norte, RN</p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <AnimatedSection key={v.titulo} delay={i * 0.1}>
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 h-full">
                  <span className="text-4xl mb-5 block">{v.icon}</span>
                  <h3 className="font-bold text-brand-dark text-xl mb-3">{v.titulo}</h3>
                  <p className="text-gray-600 leading-relaxed">{v.texto}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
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
                title="Uma metodologia que transforma"
              />
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Nossa proposta pedagógica é fundamentada em três pilares essenciais:
                  <strong className="text-brand-dark"> aprendizado ativo</strong>,
                  <strong className="text-brand-dark"> desenvolvimento socioemocional</strong> e
                  <strong className="text-brand-dark"> protagonismo estudantil</strong>.
                </p>
                <p>
                  Acreditamos que o aluno aprende melhor quando é agente de seu próprio
                  conhecimento. Por isso, nossos professores atuam como mediadores,
                  estimulando a curiosidade, o questionamento e a criatividade.
                </p>
                <p>
                  Projetos interdisciplinares, avaliações formativas e portfólios de
                  aprendizagem complementam o currículo nacional, garantindo uma educação
                  completa e significativa.
                </p>
                <p>
                  Nosso acompanhamento pedagógico individualizado garante que nenhum aluno
                  fique para trás — identificamos dificuldades precocemente e agimos com
                  planos de intervenção personalizados.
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
