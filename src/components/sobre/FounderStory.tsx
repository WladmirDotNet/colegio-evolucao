import AnimatedSection from "@/components/shared/AnimatedSection";
import SectionTitle from "@/components/shared/SectionTitle";

const formacoes = [
  { ano: "16 anos", titulo: "Ingresso na Universidade", descricao: "Entrada precoce na vida acadêmica" },
  { ano: "Graduação", titulo: "Física, Matemática e Pedagogia", descricao: "Sólida base nas três áreas" },
  { ano: "Especializações", titulo: "Pós-graduações na área", descricao: "Aprofundamento contínuo" },
  { ano: "Mestrado", titulo: "Educação Profissional", descricao: "Foco em formação para o trabalho" },
  { ano: "Atualmente", titulo: "Doutorando", descricao: "Doutorado em Educação Profissional" },
];

export default function FounderStory() {
  return (
    <section className="py-20 bg-gradient-to-br from-brand-dark to-brand-dark-2 text-white relative overflow-hidden">
      {/* Decoração de fundo */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-brand-accent/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-brand-accent/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          {/* Coluna esquerda: Foto + Cargo */}
          <AnimatedSection className="lg:col-span-2">
            <div className="relative">
              {/* Foto/avatar placeholder com iniciais */}
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-brand-accent/20 to-brand-accent-2/20 border border-white/10 backdrop-blur-sm flex items-center justify-center overflow-hidden">
                <div className="text-center p-8">
                  <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-brand-accent/30 flex items-center justify-center">
                    <span className="text-5xl font-bold text-white">EF</span>
                  </div>
                  <p className="text-brand-accent text-sm font-semibold uppercase tracking-wider mb-2">Fundador</p>
                  <p className="text-white text-xl font-bold leading-tight">
                    Eduardo Francisco
                    <br />
                    Souza das Chagas
                  </p>
                  <p className="text-white/60 text-sm mt-3 italic">
                    &ldquo;Filho da comunidade de Pirangi do Norte&rdquo;
                  </p>
                </div>
              </div>
              {/* Badge decorativo */}
              <div className="absolute -bottom-4 -right-4 bg-brand-accent text-brand-dark px-5 py-3 rounded-2xl shadow-xl font-bold text-sm">
                ✨ Diretor & Fundador
              </div>
            </div>
          </AnimatedSection>

          {/* Coluna direita: Bio + Timeline */}
          <AnimatedSection className="lg:col-span-3" delay={0.15}>
            <SectionTitle
              tag="Conheça o Fundador"
              title="Uma trajetória de dedicação à educação"
              light
            />
            <div className="space-y-4 text-white/80 leading-relaxed mt-6">
              <p>
                Desde muito jovem, Eduardo sempre demonstrou forte vínculo com os estudos,
                ingressando na universidade aos <strong className="text-brand-accent">16 anos</strong>,
                onde construiu uma sólida formação acadêmica nas áreas de Física, Matemática e
                Pedagogia.
              </p>
              <p>
                Sua trajetória profissional foi marcada por experiências em escolas privadas do
                estado, atuando como professor, coordenador e gestor — acumulando aprendizados
                significativos. Movido pelo desejo de construir algo próprio e alinhado aos seus
                princípios, decidiu trilhar um novo caminho: criar uma escola que representasse
                seus ideais e atendesse às necessidades de sua comunidade de origem.
              </p>
            </div>

            {/* Timeline de formação */}
            <div className="mt-10">
              <p className="text-brand-accent text-xs font-bold uppercase tracking-widest mb-5">
                Formação Acadêmica
              </p>
              <div className="space-y-3">
                {formacoes.map((f, i) => (
                  <div
                    key={f.ano}
                    className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors"
                    style={{ animationDelay: `${i * 0.1}s` }}
                  >
                    <span className="shrink-0 w-24 text-brand-accent font-bold text-sm">
                      {f.ano}
                    </span>
                    <div className="flex-1">
                      <p className="font-semibold text-white text-sm">{f.titulo}</p>
                      <p className="text-white/60 text-xs mt-0.5">{f.descricao}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
