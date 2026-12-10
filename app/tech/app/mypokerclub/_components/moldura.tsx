import Link from "next/link";
import { APP_URL, BASE, CONTATO, DAMA_URL } from "../_lib/config";
import type { Textos } from "../_lib/textos";
import { Espadas } from "./icones";

export function Marca() {
  return (
    <Link href={BASE} className="flex items-center gap-2" aria-label="MyPokerClub">
      <Espadas className="size-6 text-mpc-marfim" />
      <span className="font-mpc-serif text-[26px] leading-none tracking-tight">MyPokerClub</span>
    </Link>
  );
}

/** cabeçalho: marca, âncoras (só na LP) e o botão do app */
export function Cabecalho({ t, ancoras = false }: { t: Textos; ancoras?: boolean }) {
  return (
    <header className="sticky top-0 z-20 border-b border-mpc-linha/60 bg-mpc-noite/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4 md:px-6">
        <Marca />
        {ancoras && (
          <nav className="hidden gap-6 text-[14px] text-mpc-marfim-2 md:flex" aria-label="Seções">
            <a href="#recursos" className="hover:text-mpc-marfim">{t.nav.recursos}</a>
            <a href="#instalar" className="hover:text-mpc-marfim">{t.nav.instalar}</a>
            <a href="#duvidas" className="hover:text-mpc-marfim">{t.nav.duvidas}</a>
          </nav>
        )}
        <div className="ml-auto flex items-center gap-3">
          <a href={APP_URL} className="mpc-botao mpc-botao-leite min-h-10 px-4 text-[14px]">
            {t.nav.abrir}
          </a>
        </div>
      </div>
    </header>
  );
}

export function Rodape({ t }: { t: Textos }) {
  return (
    <footer className="border-t border-mpc-linha/60">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-[1fr_auto] md:px-6">
        <div className="space-y-4">
          <Marca />
          <p className="max-w-md text-[13px] leading-relaxed text-mpc-marfim-3">{t.rodape.aviso}</p>
        </div>
        <nav className="flex flex-col gap-3 text-[14px] text-mpc-marfim-2 md:items-end" aria-label="Rodapé">
          <Link href={`${BASE}/privacidade`} className="hover:text-mpc-marfim">{t.rodape.privacidade}</Link>
          <Link href={`${BASE}/termos`} className="hover:text-mpc-marfim">{t.rodape.termos}</Link>
          <a href={`mailto:${CONTATO}`} className="hover:text-mpc-marfim">{t.rodape.contato}</a>
          <Link href={DAMA_URL} className="font-mpc-mono text-[12px] uppercase tracking-[0.12em] text-mpc-marfim-3 hover:text-mpc-marfim">
            {t.rodape.feito}
          </Link>
        </nav>
      </div>
    </footer>
  );
}
