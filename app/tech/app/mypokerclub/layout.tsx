import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { textos } from "./_lib/textos";

const geist = Geist({ variable: "--font-mpc-geist", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-mpc-geist-mono", subsets: ["latin"], display: "swap" });
const instrument = Instrument_Serif({ variable: "--font-mpc-instrument", weight: "400", subsets: ["latin"], display: "swap" });

const t = textos.pt;

export const viewport: Viewport = { themeColor: "#1c0506" };

export const metadata: Metadata = {
  title: t.meta.titulo,
  description: t.meta.descricao,
  icons: { icon: "/apps/mypokerclub.png", apple: "/apps/mypokerclub.png" },
  openGraph: { title: t.meta.titulo, description: t.meta.descricao, siteName: "MyPokerClub", type: "website", locale: t.htmlLang },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`mpc ${geist.variable} ${geistMono.variable} ${instrument.variable} min-h-[100dvh] bg-mpc-noite font-mpc-sans text-mpc-marfim antialiased`}
    >
      {children}
    </div>
  );
}
