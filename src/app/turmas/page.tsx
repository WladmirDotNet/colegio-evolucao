import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AnimatedSection from "@/components/shared/AnimatedSection";
import SectionTitle from "@/components/shared/SectionTitle";
import EnrollmentCTA from "@/components/home/EnrollmentCTA";
import turmas from "@/data/turmas.json";

export const metadata: Metadata = { title: "Turmas e Cursos" };

export default function TurmasPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-64 md:h-80 flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1588072432836-e10032774350?w=1600&q=85"
          alt="Turmas do Colégio Evolução"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-brand-dark/85" />
        <div className="relative text-center text-white z-10 px-4">
          <p className="text-brand-accent text-sm font-semibold uppercase tracking-widest mb-3">Nossos cursos</p>
          <h1 className="text-4xl md:text-5xl font-bold">Turmas e Cursos</h1>
          <p className="text-white/70 text-base mt-3 max-w-xl mx-auto">
            Do Ensino Infantil ao Ensino Médio, com cursinho preparatório para o IFRN.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <AnimatedSection className="mb-12 text-center">
          <SectionTitle
            tag="Oferta Pedagógica"
            title="Conheça nossas turmas"
            subtitle="Distribuídas em dois turnos (matutino e vespertino), com estrutura adequada para cada faixa etária."
            centered
          />
        </AnimatedSection>

        <div className="space-y-10">
          {turmas.map((turma, i) => (
            <AnimatedSection key={turma.id} delay={i * 0.08}>
              <div
                className={`rounded-3xl overflow-hidden border shadow-sm hover:shadow-xl transition-all duration-300 ${
                  turma.destaque
                    ? "border-brand-accent ring-2 ring-brand-accent/30 bg-gradient-to-br from-brand-dark to-brand-dark-2"
                    : "border-gray-100 bg-white"
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-0">
                  {/* Imagem */}
                  <div className="lg:col-span-2 relative h-64 lg:h-auto min-h-[280px]">
                    <Image
                      src={turma.imagem}
                      alt={turma.nome}
                      fill
                      className="object-cover"
                    />
                    <div
                      className="absolute inset-0"
                      style={{ backgroundColor: turma.cor + "AA" }}
                    />
                    <div className="absolute inset-0 flex flex-col justify-end p-6">
                      {turma.destaque && (
                        <span className="self-start mb-3 px-3 py-1 rounded-full bg-brand-accent text-brand-dark text-xs font-bold uppercase tracking-wider">
                          ⭐ Destaque
                        </span>
                      )}
                      <p className="text-white/80 text-xs font-semibold uppercase tracking-widest mb-1">
                        {turma.nivel}
                      </p>
                      <h2 className="text-white text-3xl font-bold leading-tight">
                        {turma.nome}
                      </h2>
                      <p className="text-white/80 text-sm mt-1">{turma.faixa}</p>
                    </div>
                  </div>

                  {/* Conteúdo */}
                  <div className="lg:col-span-3 p-8">
                    <p
                      className={`text-base leading-relaxed mb-6 ${
                        turma.destaque ? "text-white/80" : "text-gray-600"
                      }`}
                    >
                      {turma.descricao}
                    </p>

                    {/* Turmas e turnos */}
                    <div className="mb-6">
                      <p
                        className={`text-xs font-bold uppercase tracking-widest mb-3 ${
                          turma.destaque ? "text-brand-accent" : "text-gray-400"
                        }`}
                      >
                        Turmas oferecidas
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {turma.turmas.map((t) => (
                          <div
                            key={t.label}
                            className={`flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg ${
                              turma.destaque
                                ? "bg-white/10 border border-white/20"
                                : "bg-brand-gray border border-gray-100"
                            }`}
                          >
                            <span
                              className={`font-semibold text-sm ${
                                turma.destaque ? "text-white" : "text-brand-dark"
                              }`}
                            >
                              {t.label}
                            </span>
                            <div className="flex gap-1">
                              {t.turnos.map((turno) => (
                                <span
                                  key={turno}
                                  className={`text-xs px-2 py-0.5 rounded ${
                                    turno === "Matutino"
                                      ? "bg-amber-100 text-amber-800"
                                      : "bg-indigo-100 text-indigo-800"
                                  }`}
                                  title={turno}
                                >
                                  {turno === "Matutino" ? "🌅 M" : "🌆 V"}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* CTA */}
                    {turma.destaque ? (
                      <Link
                        href="/aprova-evolucao"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-accent text-brand-dark text-sm font-bold hover:bg-white transition-colors"
                      >
                        Conheça o APROVA EVOLUÇÃO →
                      </Link>
                    ) : (
                      <Link
                        href="/contato"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-light text-brand-dark text-sm font-semibold hover:bg-brand-accent transition-colors"
                      >
                        Saber mais sobre esta etapa →
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Legenda turnos */}
        <AnimatedSection className="mt-12 text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-6 px-6 py-4 rounded-xl bg-brand-gray border border-gray-100">
            <span className="flex items-center gap-2 text-sm text-gray-600">
              <span className="text-xs px-2 py-0.5 rounded bg-amber-100 text-amber-800">🌅 M</span>
              Matutino
            </span>
            <span className="flex items-center gap-2 text-sm text-gray-600">
              <span className="text-xs px-2 py-0.5 rounded bg-indigo-100 text-indigo-800">🌆 V</span>
              Vespertino
            </span>
          </div>
        </AnimatedSection>
      </div>

      <EnrollmentCTA />
    </>
  );
}
