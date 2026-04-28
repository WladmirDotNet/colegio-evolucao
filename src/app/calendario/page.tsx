import type { Metadata } from "next";
import Image from "next/image";
import AnimatedSection from "@/components/shared/AnimatedSection";
import SectionTitle from "@/components/shared/SectionTitle";
import calendario from "@/data/calendario.json";

export const metadata: Metadata = { title: "Calendário Escolar" };

const tipoConfig: Record<string, { cor: string; label: string }> = {
  letivo: { cor: "bg-blue-100 text-blue-700", label: "Letivo" },
  evento: { cor: "bg-brand-light text-brand-dark", label: "Evento" },
  feriado: { cor: "bg-orange-100 text-orange-700", label: "Feriado/Recesso" },
  avaliacao: { cor: "bg-purple-100 text-purple-700", label: "Avaliação" },
  reuniao: { cor: "bg-yellow-100 text-yellow-700", label: "Reunião" },
  matricula: { cor: "bg-green-100 text-green-700", label: "Matrícula" },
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
        <div className="absolute inset-0 bg-brand-dark/80" />
        <div className="relative text-center text-white z-10 px-4">
          <p className="text-brand-accent text-sm font-semibold uppercase tracking-widest mb-3">Organize-se</p>
          <h1 className="text-4xl md:text-5xl font-bold">Calendário Escolar 2026</h1>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Legenda */}
        <AnimatedSection className="mb-12">
          <SectionTitle tag="Ano Letivo 2026" title="Datas e Eventos Importantes" />
          <div className="flex flex-wrap gap-3 mt-6">
            {Object.entries(tipoConfig).map(([, cfg]) => (
              <span key={cfg.label} className={`px-3 py-1 rounded-full text-xs font-semibold ${cfg.cor}`}>
                {cfg.label}
              </span>
            ))}
          </div>
        </AnimatedSection>

        {/* Meses */}
        <div className="space-y-10">
          {calendario.map((mes, i) => (
            <AnimatedSection key={mes.mes} delay={i * 0.05}>
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="bg-brand-dark px-6 py-4">
                  <h2 className="text-white font-bold text-lg">{mes.mes}</h2>
                </div>
                <div className="divide-y divide-gray-100">
                  {mes.eventos.map((evento, j) => {
                    const cfg = tipoConfig[evento.tipo] || tipoConfig.evento;
                    const dataFormatada = new Date(evento.data + "T12:00:00").toLocaleDateString("pt-BR", {
                      day: "2-digit",
                      month: "2-digit",
                    });
                    return (
                      <div key={j} className="flex items-start gap-4 px-6 py-4 hover:bg-brand-gray transition-colors">
                        <div className="shrink-0 text-center w-12">
                          <p className="text-2xl font-bold text-brand-dark">{dataFormatada.split("/")[0]}</p>
                          <p className="text-xs text-gray-400">/{dataFormatada.split("/")[1]}</p>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <p className="font-semibold text-brand-dark">{evento.titulo}</p>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${cfg.cor}`}>
                              {cfg.label}
                            </span>
                          </div>
                          <p className="text-gray-500 text-sm mt-0.5">{evento.descricao}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </>
  );
}
