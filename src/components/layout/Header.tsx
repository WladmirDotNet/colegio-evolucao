"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

type NavLink = { href: string; label: string; highlight?: boolean };

const navLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/sobre", label: "Sobre" },
  { href: "/turmas", label: "Turmas" },
  { href: "/aprova-evolucao", label: "APROVA", highlight: true },
  { href: "/infraestrutura", label: "Infra" },
  { href: "/equipe", label: "Equipe" },
  { href: "/galeria", label: "Galeria" },
  { href: "/calendario", label: "Calendário" },
  { href: "/noticias", label: "Notícias" },
  { href: "/contato", label: "Contato" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-shadow duration-300 bg-brand-dark ${
        scrolled ? "shadow-lg" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo: ícone colorido + texto branco */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <Image
              src="/colegio-evolucao/logo-icone.png"
              alt=""
              width={50}
              height={45}
              className="h-9 w-auto group-hover:scale-110 transition-transform"
              priority
            />
            <Image
              src="/colegio-evolucao/logo-texto-branco.png"
              alt="Colégio Evolução"
              width={200}
              height={45}
              className="h-7 w-auto"
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden xl:flex items-center gap-0.5">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              if (link.highlight) {
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition-colors ${
                      isActive
                        ? "bg-amber-300 text-brand-dark"
                        : "bg-amber-400/20 text-amber-300 border border-amber-400/40 hover:bg-amber-300 hover:text-brand-dark hover:border-amber-300"
                    }`}
                  >
                    ⭐ {link.label}
                  </Link>
                );
              }
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-2.5 py-2 rounded text-sm font-medium transition-colors ${
                    isActive
                      ? "text-brand-accent"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contato"
              className="ml-2 px-4 py-2 rounded bg-brand-accent text-brand-dark text-sm font-bold hover:bg-white transition-colors"
            >
              Matrícula
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            className="xl:hidden text-white p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile drawer */}
        {menuOpen && (
          <div className="xl:hidden pb-4 border-t border-white/20 mt-2 pt-4">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              const labelFull = link.href === "/infraestrutura" ? "Infraestrutura" : link.label;
              if (link.highlight) {
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`block px-3 py-3 rounded text-sm font-bold transition-colors ${
                      isActive
                        ? "bg-amber-300 text-brand-dark"
                        : "bg-amber-400/20 text-amber-300 border border-amber-400/40"
                    }`}
                  >
                    ⭐ APROVA EVOLUÇÃO — Cursinho IFRN
                  </Link>
                );
              }
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block px-3 py-3 rounded text-sm font-medium transition-colors ${
                    isActive
                      ? "text-brand-accent bg-white/10"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {labelFull}
                </Link>
              );
            })}
            <Link
              href="/contato"
              className="block mt-3 px-4 py-3 rounded bg-brand-accent text-brand-dark text-sm font-bold text-center hover:bg-white transition-colors"
            >
              Matrículas Abertas
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
