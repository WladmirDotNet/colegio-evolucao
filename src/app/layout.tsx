import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    template: "%s | Colégio Evolução",
    default: "Colégio Evolução — Onde o futuro começa",
  },
  description:
    "Colégio Evolução em Pirangi do Norte — Parnamirim/RN. Ensino de qualidade do Infantil ao Ensino Médio, com Cursinho Preparatório IFRN APROVA EVOLUÇÃO.",
  openGraph: {
    title: "Colégio Evolução — Onde o futuro começa",
    description:
      "Ensino de qualidade do Infantil ao Ensino Médio em Pirangi do Norte — Parnamirim/RN.",
    locale: "pt_BR",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/colegio-evolucao/favicon.ico", sizes: "any" },
      { url: "/colegio-evolucao/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/colegio-evolucao/apple-icon.png", type: "image/png", sizes: "180x180" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={inter.className}>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
