import AnimatedSection from "@/components/shared/AnimatedSection";
import SectionTitle from "@/components/shared/SectionTitle";

const testimonials = [
  {
    nome: "Patrícia Almeida",
    filho: "Mãe do Gabriel, 4º ano",
    foto: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&q=80",
    texto:
      "O Colégio Evolução transformou a relação do meu filho com os estudos. Os professores são dedicados e realmente conhecem cada aluno pelo nome. Me sinto parte de uma família.",
  },
  {
    nome: "Marcos Oliveira",
    filho: "Pai da Sofia, 2º ano",
    foto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&q=80",
    texto:
      "A metodologia da escola é diferente de tudo que já vi. Minha filha chegava em casa animada contando o que aprendeu. Resultado? Aprendeu a ler em tempo recorde e ainda ama livros!",
  },
  {
    nome: "Aline Ferreira",
    filho: "Mãe do Pedro e da Ana, 7º e 3º anos",
    foto: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=80&h=80&fit=crop&q=80",
    texto:
      "Tenho dois filhos no Colégio Evolução e a experiência foi excelente para ambos. A escola tem uma preocupação genuína com o desenvolvimento integral das crianças, não apenas com as notas.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-brand-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="mb-14">
          <SectionTitle
            tag="Depoimentos"
            title="O que as famílias dizem"
            subtitle="A satisfação das famílias é o nosso maior indicador de qualidade."
          />
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <AnimatedSection key={t.nome} delay={i * 0.12}>
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col h-full">
                <div className="flex mb-3">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} className="w-4 h-4 text-brand-accent" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <svg className="w-8 h-8 text-brand-accent/30 mb-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                </svg>
                <p className="text-gray-600 text-sm leading-relaxed flex-1 italic">{t.texto}</p>
                <div className="flex items-center gap-3 mt-6 pt-5 border-t border-gray-100">
                  <img src={t.foto} alt={t.nome} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <p className="font-semibold text-brand-dark text-sm">{t.nome}</p>
                    <p className="text-gray-400 text-xs">{t.filho}</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
