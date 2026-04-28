"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import galeria from "@/data/galeria.json";

export default function GaleriaPage() {
  const [anoSelecionado, setAnoSelecionado] = useState(galeria[0].ano);
  const [albumSelecionado, setAlbumSelecionado] = useState<string | null>(null);

  const dadosAno = galeria.find((g) => g.ano === anoSelecionado)!;
  const albumAtual = albumSelecionado
    ? dadosAno.albums.find((a) => a.id === albumSelecionado)
    : null;

  return (
    <>
      {/* Hero */}
      <section className="relative h-64 flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url(https://images.unsplash.com/photo-1503676382389-4809596d5290?w=1600&q=85)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-brand-dark/80" />
        <div className="relative text-center text-white z-10 px-4">
          <p className="text-brand-accent text-sm font-semibold uppercase tracking-widest mb-3">Memórias</p>
          <h1 className="text-4xl md:text-5xl font-bold">Galeria de Fotos</h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Seletor de ano */}
        <div className="flex items-center gap-3 mb-10">
          <span className="text-gray-500 text-sm font-medium">Ano:</span>
          {galeria.map((g) => (
            <button
              key={g.ano}
              onClick={() => { setAnoSelecionado(g.ano); setAlbumSelecionado(null); }}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
                anoSelecionado === g.ano
                  ? "bg-brand-dark text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-brand-light"
              }`}
            >
              {g.ano}
            </button>
          ))}
        </div>

        {/* Breadcrumb */}
        {albumAtual && (
          <div className="flex items-center gap-2 mb-8 text-sm text-gray-500">
            <button onClick={() => setAlbumSelecionado(null)} className="hover:text-brand-dark transition-colors">
              {anoSelecionado}
            </button>
            <span>/</span>
            <span className="text-brand-dark font-semibold">{albumAtual.titulo}</span>
          </div>
        )}

        <AnimatePresence mode="wait">
          {!albumAtual ? (
            <motion.div
              key="albums"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {dadosAno.albums.map((album) => (
                <button
                  key={album.id}
                  onClick={() => setAlbumSelecionado(album.id)}
                  className="group text-left rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={album.fotos[0].src}
                      alt={album.titulo}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-brand-dark/30 group-hover:bg-brand-dark/10 transition-colors" />
                    <div className="absolute bottom-3 right-3 px-2 py-1 rounded bg-black/50 text-white text-xs">
                      {album.fotos.length} fotos
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-brand-dark group-hover:text-brand-accent transition-colors">{album.titulo}</h3>
                    <p className="text-gray-400 text-sm mt-1">{anoSelecionado}</p>
                  </div>
                </button>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="fotos"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
            >
              {albumAtual.fotos.map((foto, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="relative aspect-square rounded-xl overflow-hidden group"
                >
                  <Image
                    src={foto.src}
                    alt={foto.alt}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
