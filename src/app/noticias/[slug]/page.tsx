import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import noticias from "@/data/noticias.json";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return noticias.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const noticia = noticias.find((n) => n.slug === slug);
  if (!noticia) return { title: "Notícia não encontrada" };
  return { title: noticia.titulo };
}

export default async function NoticiaPage({ params }: Props) {
  const { slug } = await params;
  const noticia = noticias.find((n) => n.slug === slug);
  if (!noticia) notFound();

  const date = new Date(noticia.data + "T12:00:00").toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const relacionadas = noticias.filter((n) => n.slug !== slug).slice(0, 3);

  return (
    <article>
      {/* Hero */}
      <div className="relative h-80 md:h-96">
        <Image
          src={noticia.imagem}
          alt={noticia.titulo}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-brand-dark/75" />
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-10 w-full">
            <span className="inline-block px-3 py-1 rounded bg-brand-accent text-brand-dark text-xs font-bold mb-4">
              {noticia.categoria}
            </span>
            <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight">
              {noticia.titulo}
            </h1>
            <p className="text-white/60 text-sm mt-3">{date}</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14">
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed mb-14">
          <p className="text-xl text-gray-600 font-medium mb-6 leading-relaxed">{noticia.resumo}</p>
          <p>{noticia.conteudo}</p>
        </div>

        <div className="border-t border-gray-200 pt-10">
          <Link
            href="/noticias"
            className="inline-flex items-center gap-2 text-brand-dark font-semibold hover:text-brand-accent transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Voltar para Notícias
          </Link>
        </div>

        {/* Relacionadas */}
        {relacionadas.length > 0 && (
          <div className="mt-14">
            <h2 className="text-2xl font-bold text-brand-dark mb-8">Mais notícias</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relacionadas.map((n) => (
                <Link key={n.slug} href={`/noticias/${n.slug}`} className="group">
                  <div className="relative h-36 rounded-xl overflow-hidden mb-3">
                    <Image src={n.imagem} alt={n.titulo} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <p className="text-xs text-brand-accent font-semibold mb-1">{n.categoria}</p>
                  <p className="font-semibold text-brand-dark text-sm group-hover:text-brand-accent transition-colors leading-snug">
                    {n.titulo}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
