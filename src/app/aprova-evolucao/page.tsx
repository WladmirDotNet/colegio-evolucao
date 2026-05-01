import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AnimatedSection from "@/components/shared/AnimatedSection";
import SectionTitle from "@/components/shared/SectionTitle";

export const metadata: Metadata = {
  title: "APROVA EVOLUÇÃO — Cursinho Preparatório IFRN",
  description:
    "Cursinho preparatório intensivo para o IFRN — Instituto Federal do Rio Grande do Norte. Conteúdo completo, simulados e suporte pedagógico para a aprovação.",
};

const diferenciais = [
  {
    icon: "🎯",
    titulo: "Foco no IFRN",
    descricao: "Material e metodologia dedicados ao perfil das provas do Instituto Federal",
  },
  {
    icon: "📊",
    titulo: "Simulados Regulares",
    descricao: "Simulados frequentes que treinam ritmo, pressão e gestão do tempo de prova",
  },
  {
    icon: "👨‍🏫",
    titulo: "Corpo Docente Qualificado",
    descricao: "Professores experientes com sólida formação acadêmica e prática em vestibulares",
  },
  {
    icon: "🤝",
    titulo: "Plantão de Dúvidas",
    descricao: "Suporte pedagógico contínuo — nunca deixamos uma dúvida sem resposta",
  },
  {
    icon: "📚",
    titulo: "Material Completo",
    descricao: "Apostilas, listas de exercícios e recursos digitais alinhados ao edital",
  },
  {
    icon: "🧠",
    titulo: "Acompanhamento Individual",
    descricao: "Identificamos pontos fortes e fracos de cada aluno para intervir cedo",
  },
];

export default function AprovaEvolucaoPage() {
  return (
    <>
      {/* Hero exclusivo — identidade visual diferente */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-brand-dark-2 via-brand-dark to-[#0A1640]">
        {/* Decoração */}
        <div className="absolute top-1/4 right-10 w-96 h-96 rounded-full bg-brand-accent/20 blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 left-10 w-72 h-72 rounded-full bg-amber-400/10 blur-3xl pointer-events-none" />

        {/* Padrão geométrico de fundo */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 text-sm font-medium mb-8">
            ⭐ Cursinho Preparatório Exclusivo
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-3">
            <span className="block text-amber-300 text-2xl md:text-3xl tracking-widest mb-3 font-semibold">
              APROVA
            </span>
            <span className="text-white">EVOLUÇÃO</span>
          </h1>

          <p className="text-brand-accent text-xl md:text-2xl font-medium mb-6">
            Sua aprovação no IFRN começa aqui
          </p>

          <p className="text-lg text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed">
            Cursinho preparatório intensivo para o Instituto Federal do Rio Grande do Norte.
            Conteúdo completo, simulados regulares e suporte pedagógico personalizado.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/5599991957140?text=Ol%C3%A1!%20Quero%20saber%20mais%20sobre%20o%20cursinho%20APROVA%20EVOLU%C3%87%C3%83O%20para%20o%20IFRN."
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-xl bg-amber-400 text-brand-dark font-bold text-base hover:bg-amber-300 transition-colors shadow-lg"
            >
              Garanta sua vaga pelo WhatsApp
            </a>
            <Link
              href="#diferenciais"
              className="px-8 py-4 rounded-xl border-2 border-white/30 text-white font-bold text-base hover:bg-white/10 transition-colors"
            >
              Conheça o cursinho ↓
            </Link>
          </div>

          {/* Stats rápidos */}
          <div className="grid grid-cols-3 gap-4 mt-12 max-w-md mx-auto">
            <div className="text-center">
              <p className="text-3xl font-bold text-amber-300">IFRN</p>
              <p className="text-white/60 text-xs">Foco exclusivo</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-amber-300">🌆</p>
              <p className="text-white/60 text-xs">Vespertino</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-amber-300">9º</p>
              <p className="text-white/60 text-xs">A partir do 9º ano</p>
            </div>
          </div>
        </div>
      </section>

      {/* Para quem é */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <SectionTitle
                tag="Para Quem É"
                title="Para concluintes do 9º ano com sonhos grandes"
              />
              <div className="space-y-4 text-gray-600 leading-relaxed mt-6">
                <p>
                  O <strong className="text-brand-dark">APROVA EVOLUÇÃO</strong> é o cursinho
                  preparatório intensivo do Colégio Evolução, dedicado exclusivamente à preparação
                  para o concorrido processo seletivo do{" "}
                  <strong className="text-brand-dark">IFRN — Instituto Federal do Rio Grande do Norte</strong>.
                </p>
                <p>
                  Voltado para estudantes concluintes do 9º ano (e equivalentes), o curso oferece a
                  base teórica e a prática necessárias para enfrentar a prova com confiança,
                  trabalhando todas as áreas do conhecimento exigidas no edital.
                </p>
                <p>
                  Aulas no <strong className="text-brand-dark">turno vespertino</strong>, em formato
                  intensivo, com ambiente preparado para o foco e o estudo de alta performance.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.15}>
              <div className="relative h-96 rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=85"
                  alt="Cursinho APROVA EVOLUÇÃO"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-amber-300 text-xs font-bold uppercase tracking-widest mb-1">
                    Cursinho IFRN
                  </p>
                  <p className="text-white text-2xl font-bold leading-tight">
                    Preparação completa para a aprovação
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section id="diferenciais" className="py-20 bg-brand-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-14 text-center">
            <SectionTitle
              tag="O que oferecemos"
              title="Diferenciais do APROVA EVOLUÇÃO"
              subtitle="Tudo que você precisa para chegar preparado no dia da prova."
              centered
            />
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {diferenciais.map((d, i) => (
              <AnimatedSection key={d.titulo} delay={i * 0.08}>
                <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all h-full">
                  <span className="text-4xl mb-4 block">{d.icon}</span>
                  <h3 className="font-bold text-brand-dark text-lg mb-2">{d.titulo}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{d.descricao}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="py-20 bg-gradient-to-br from-brand-dark-2 via-brand-dark to-[#0A1640] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-amber-400/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-brand-accent/10 blur-3xl pointer-events-none" />

        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <AnimatedSection>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 text-sm font-medium mb-8">
              🎓 Vagas limitadas
            </span>

            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Pronto para conquistar sua vaga{" "}
              <span className="text-amber-300">no IFRN?</span>
            </h2>

            <p className="text-white/70 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
              Fale com nossa equipe pelo WhatsApp e dê o primeiro passo rumo à aprovação.
            </p>

            <a
              href="https://wa.me/5599991957140?text=Ol%C3%A1!%20Quero%20me%20inscrever%20no%20APROVA%20EVOLU%C3%87%C3%83O%20para%20o%20IFRN."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-amber-400 text-brand-dark font-bold text-base hover:bg-amber-300 transition-colors shadow-xl"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Quero me inscrever pelo WhatsApp
            </a>

            <p className="mt-8 text-white/50 text-sm">
              Ou ligue: <a href="tel:+5599991957140" className="text-amber-300 hover:underline">(99) 99195-7140</a>
            </p>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
