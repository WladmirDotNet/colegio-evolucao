"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import SectionTitle from "@/components/shared/SectionTitle";

const marcos = [
  { ano: "2022", alunos: "30", label: "Início", descricao: "Reforço escolar na casa da mãe do fundador" },
  { ano: "2022", alunos: "50", label: "1º semestre", descricao: "Crescimento rápido nos primeiros meses" },
  { ano: "2023", alunos: "100+", label: "Consolidação", descricao: "Mais de 100 alunos em apenas um ano" },
  { ano: "2024", alunos: "200+", label: "Expansão", descricao: "Dobra o número de matrículas" },
  { ano: "2025", alunos: "300+", label: "Crescimento", descricao: "Conquista da comunidade local" },
  { ano: "2026", alunos: "400+", label: "Hoje", descricao: "Educação Infantil ao Ensino Médio + APROVA EVOLUÇÃO" },
];

export default function GrowthTimeline() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-brand-light via-white to-brand-light relative overflow-hidden">
      {/* Decoração */}
      <div className="absolute top-10 right-10 w-72 h-72 rounded-full bg-brand-accent/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-72 h-72 rounded-full bg-brand-accent/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <SectionTitle
            tag="Nossa Trajetória"
            title="De 30 a 400+ alunos em 4 anos"
            subtitle="Um crescimento construído com dedicação, qualidade pedagógica e a confiança das famílias de Pirangi."
            centered
          />
        </motion.div>

        {/* Timeline horizontal (desktop) */}
        <div className="hidden lg:block relative">
          {/* Linha conectora */}
          <div className="absolute top-12 left-0 right-0 h-1 bg-gradient-to-r from-brand-accent/30 via-brand-accent to-brand-accent/30" />

          <div className="grid grid-cols-6 gap-4">
            {marcos.map((m, i) => (
              <motion.div
                key={i}
                className="relative flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
              >
                {/* Círculo com número */}
                <div className="relative z-10 w-24 h-24 rounded-full bg-gradient-to-br from-brand-accent to-brand-accent-2 flex flex-col items-center justify-center shadow-xl border-4 border-white">
                  <p className="text-white font-bold text-base leading-none">{m.alunos}</p>
                  <p className="text-white/90 text-[10px] uppercase tracking-wider mt-1">alunos</p>
                </div>
                {/* Ano abaixo */}
                <p className="mt-4 text-2xl font-bold text-brand-dark">{m.ano}</p>
                <p className="text-brand-accent-2 text-xs font-semibold uppercase tracking-wider mt-1">
                  {m.label}
                </p>
                <p className="text-gray-600 text-xs mt-3 leading-relaxed max-w-[140px]">
                  {m.descricao}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Timeline vertical (mobile) */}
        <div className="lg:hidden relative space-y-6">
          {/* Linha conectora vertical */}
          <div className="absolute top-0 bottom-0 left-12 w-0.5 bg-gradient-to-b from-brand-accent via-brand-accent to-brand-accent/30" />

          {marcos.map((m, i) => (
            <motion.div
              key={i}
              className="relative flex items-start gap-4 pl-2"
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.08, duration: 0.5 }}
            >
              <div className="shrink-0 relative z-10 w-20 h-20 rounded-full bg-gradient-to-br from-brand-accent to-brand-accent-2 flex flex-col items-center justify-center shadow-lg border-4 border-white">
                <p className="text-white font-bold text-sm leading-none">{m.alunos}</p>
                <p className="text-white/80 text-[9px] uppercase tracking-wider mt-0.5">alunos</p>
              </div>
              <div className="flex-1 pt-1">
                <div className="flex items-baseline gap-2">
                  <p className="text-xl font-bold text-brand-dark">{m.ano}</p>
                  <span className="text-brand-accent-2 text-xs font-semibold uppercase tracking-wider">
                    {m.label}
                  </span>
                </div>
                <p className="text-gray-600 text-sm mt-1 leading-relaxed">{m.descricao}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mensagem inspiradora */}
        <motion.div
          className="mt-14 text-center"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1.2 }}
        >
          <p className="inline-block px-6 py-3 rounded-full bg-brand-dark text-white text-sm font-medium">
            🚀 Mais do que crescer em números — crescemos em qualidade
          </p>
        </motion.div>
      </div>
    </section>
  );
}
