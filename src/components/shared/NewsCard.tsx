import Image from "next/image";
import Link from "next/link";

interface NewsItem {
  slug: string;
  titulo: string;
  data: string;
  resumo: string;
  imagem: string;
  categoria: string;
}

export default function NewsCard({ item }: { item: NewsItem }) {
  const date = new Date(item.data + "T12:00:00").toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <Link
      href={`/noticias/${item.slug}`}
      className="group flex flex-col rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100"
    >
      <div className="relative h-48 overflow-hidden">
        <Image
          src={item.imagem}
          alt={item.titulo}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-3 left-3 px-2 py-1 rounded bg-brand-accent text-brand-dark text-xs font-bold">
          {item.categoria}
        </span>
      </div>
      <div className="flex flex-col flex-1 p-5">
        <p className="text-xs text-gray-400 mb-2">{date}</p>
        <h3 className="font-bold text-brand-dark text-base leading-snug mb-2 group-hover:text-brand-accent transition-colors">
          {item.titulo}
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed line-clamp-3 flex-1">
          {item.resumo}
        </p>
        <span className="mt-4 text-brand-accent text-sm font-semibold group-hover:underline">
          Leia mais →
        </span>
      </div>
    </Link>
  );
}
