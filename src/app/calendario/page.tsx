import type { Metadata } from "next";
import Image from "next/image";
import AnimatedSection from "@/components/shared/AnimatedSection";
import SectionTitle from "@/components/shared/SectionTitle";
import calendario from "@/data/calendario.json";

export const metadata: Metadata = { title: "Calendário Escolar 2026" };

const tipoIcons: Record<string, string> = {
  "Trabalhos": "📝",
  "I Simulado": "🎯",
  "II Simulado": "🎯",
  "I Simulado Final": "🎯",
  "Provas": "📋",
  "Provas finais": "📋",
  "Provas de recuperação": "🔄",
};

export default function CalendarioPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-64 flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1600&q=85"
          alt="Calendário escolar"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-brand-dark/85" />
        <div className="relative text-center text-white z-10 px-4">
          <p className="text-brand-accent text-sm font-semibold uppercase tracking-widest mb-3">Organize-se</p>
          <h1 className="text-4xl md:text-5xl font-bold">Calendário Escolar 2026</h1>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Bimestres */}
        <AnimatedSection className="mb-10">
          <SectionTitle
            tag="Ano Letivo 2026"
            title="Bimestres e Avaliações"
            subtitle="Acompanhe os períodos letivos, simulados, provas e plantões pedagógicos."
          />
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {calendario.bimestres.map((bim, i) => (
            <AnimatedSection key={bim.numero} delay={i * 0.08}>
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden h-full flex flex-col">
                {/* Header bimestre */}
                <div className={`px-6 py-4 ${bim.final ? "bg-gradient-to-r from-brand-dark to-brand-dark-2" : "bg-brand-dark"}`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-brand-accent text-xs font-bold uppercase tracking-widest">
                        {bim.numero}º Bimestre {bim.final && "— Final"}
                      </p>
                      <p className="text-white text-sm mt-0.5">{bim.periodo}</p>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-brand-accent/20 flex items-center justify-center">
                      <span className="text-brand-accent text-xl font-bold">{bim.numero}</span>
                    </div>
                  </div>
                </div>

                {/* Avaliações */}
                <div className="p-6 flex-1">
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">
                    Avaliações
                  </p>
                  <ul className="space-y-2.5">
                    {bim.avaliacoes.map((av) => (
                      <li key={av.tipo} className="flex items-start gap-3 text-sm">
                        <span className="shrink-0 text-base">{tipoIcons[av.tipo] || "📌"}</span>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-brand-dark">{av.tipo}</p>
                          <p className="text-gray-500 text-xs mt-0.5">{av.datas}</p>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {bim.plantao && (
                    <div className="mt-5 p-3 rounded-lg bg-amber-50 border border-amber-100">
                      <p className="text-xs font-bold uppercase tracking-widest text-amber-700 mb-1">
                        Plantão Pedagógico
                      </p>
                      <p className="text-sm text-amber-900">{bim.plantao}</p>
                    </div>
                  )}

                  {bim.entregaResultados && (
                    <div className="mt-5 p-4 rounded-lg bg-brand-light border border-brand-accent/30">
                      <p className="text-xs font-bold uppercase tracking-widest text-brand-dark mb-2">
                        📊 Entrega de Resultados
                      </p>
                      <ul className="space-y-1.5">
                        {bim.entregaResultados.map((r) => (
                          <li key={r.etapa} className="text-xs text-brand-dark">
                            <span className="font-semibold">{r.etapa}:</span>{" "}
                            <span className="text-gray-600">{r.data}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Datas Especiais */}
        <AnimatedSection className="mb-10">
          <SectionTitle
            tag="Eventos"
            title="Datas Especiais"
            subtitle="Celebrações, festas e eventos marcantes do ano letivo."
          />
        </AnimatedSection>

        <div className="space-y-3">
          {calendario.datasEspeciais.map((evento, i) => {
            const dataObj = new Date(evento.data + "T12:00:00");
            const dia = dataObj.getDate().toString().padStart(2, "0");
            const mes = dataObj.toLocaleDateString("pt-BR", { month: "short" }).replace(".", "");
            return (
              <AnimatedSection key={evento.data} delay={i * 0.04}>
                <div className="flex items-center gap-5 p-5 bg-white rounded-xl border border-gray-100 hover:border-brand-accent hover:shadow-md transition-all group">
                  <div className="shrink-0 w-16 text-center bg-brand-accent rounded-lg py-2">
                    <p className="text-2xl font-bold text-brand-dark leading-none">{dia}</p>
                    <p className="text-[10px] uppercase font-bold text-brand-dark/70 mt-0.5">{mes}</p>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-brand-dark group-hover:text-brand-accent-2 transition-colors">
                      {evento.titulo}
                    </h3>
                    <p className="text-sm text-gray-500 mt-0.5">{evento.descricao}</p>
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>

        {/* Nota */}
        <AnimatedSection className="mt-12">
          <div className="p-5 rounded-xl bg-brand-gray border border-gray-100 text-center text-sm text-gray-500">
            📌 Calendário válido para o ano letivo de 2026. Datas sujeitas a ajustes — sempre confirme com a secretaria.
          </div>
        </AnimatedSection>
      </div>
    </>
  );
}
