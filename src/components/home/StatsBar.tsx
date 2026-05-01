"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "2022", label: "Fundada em", suffix: "" },
  { value: "400+", label: "Alunos matriculados em 2026", suffix: "" },
  { value: "19", label: "Salas de aula climatizadas", suffix: "" },
  { value: "2", label: "Prédios integrados", suffix: "" },
];

export default function StatsBar() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="bg-brand-accent py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5, ease: "easeOut" }}
            >
              <p className="text-4xl font-bold text-brand-dark">
                {stat.value}
                <span className="text-2xl">{stat.suffix}</span>
              </p>
              <p className="text-brand-dark/70 text-sm font-medium mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
