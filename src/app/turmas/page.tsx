import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AnimatedSection from "@/components/shared/AnimatedSection";
import SectionTitle from "@/components/shared/SectionTitle";
import turmas from "@/data/turmas.json";

export const metadata: Metadata = { title: "Turmas e Séries" };

const niveis = ["Educação Infantil", "Fundamental I", "Fundamental II"];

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
        <div className="absolute inset-0 bg-brand-dark/80" />
        <div className="relative text-center text-white z-10 px-4">
          <p className="text-brand-accent text-sm font-semibold uppercase tracking-widest mb-3">Nossos cursos</p>
          <h1 className="text-4xl md:text-5xl font-bold">Turmas e Séries</h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {niveis.map((nivel) => {
          const turmasNivel = turmas.filter((t) => t.nivel === nivel);
          return (
            <div key={nivel} className="mb-20">
              <AnimatedSection className="mb-10">
                <div className="flex items-center gap-4">
                  <div className="h-0.5 w-12 bg-brand-accent" />
                  <SectionTitle tag={nivel} title={nivel} />
                </div>
              </AnimatedSection>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {turmasNivel.map((turma, i) => (
                  <AnimatedSection key={turma.id} delay={i * 0.1}>
                    <div className="rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group">
                      <div className="relative h-48">
                        <Image
                          src={turma.imagem}
                          alt={turma.nome}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0" style={{ backgroundColor: turma.cor + "CC" }} />
                        <div className="absolute bottom-0 left-0 right-0 p-5">
                          <h3 className="text-white font-bold text-xl">{turma.nome}</h3>
                          <p className="text-white/80 text-sm">{turma.faixa}</p>
                        </div>
                      </div>
                      <div className="p-6">
                        <p className="text-gray-600 text-sm leading-relaxed mb-5">{turma.descricao}</p>
                        <Link
                          href="/contato"
                          className="inline-block px-5 py-2 rounded-lg bg-brand-light text-brand-dark text-sm font-semibold hover:bg-brand-accent transition-colors"
                        >
                          Saber mais sobre esta turma
                        </Link>
                      </div>
                    </div>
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
