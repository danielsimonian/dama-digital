// Telas do app redesenhadas em HTML (nítidas em qualquer tela, sem prints que envelhecem).
import type { Idioma } from "../_lib/config";
import type { Textos } from "../_lib/textos";
import { Check, Compartilhar, Espadas, Mais } from "./icones";

const MOEDA: Record<Idioma, [string, string]> = { pt: ["pt-BR", "BRL"], es: ["es", "USD"], en: ["en-US", "USD"] };
const dinheiro = (l: Idioma, centavos: number) =>
  new Intl.NumberFormat(MOEDA[l][0], { style: "currency", currency: MOEDA[l][1] }).format(centavos / 100);
const numero = (l: Idioma, n: number) => new Intl.NumberFormat(MOEDA[l][0]).format(n);

export function Celular({ children, rotulo, className = "" }: { children: React.ReactNode; rotulo: string; className?: string }) {
  return (
    <figure
      aria-label={rotulo}
      className={`relative mx-auto w-[280px] shrink-0 rounded-[44px] border border-mpc-linha-forte bg-mpc-noite-850 p-2.5 shadow-[0_40px_80px_-20px_rgb(28_5_6/0.9),0_0_0_1px_rgb(243_234_219/0.04)] ${className}`}
    >
      <div className="relative h-[560px] overflow-hidden rounded-[36px] mpc-brilho">
        <div className="absolute left-1/2 top-2.5 h-6 w-24 -translate-x-1/2 rounded-full bg-mpc-noite" aria-hidden />
        <div className="h-full px-4 pb-4 pt-12">{children}</div>
      </div>
    </figure>
  );
}

// 10 entradas de 100 = 10.000 fichas; os saldos somam zero e os acertos batem com eles
const JOGADORES = [
  { nome: "Bruno", entradas: 2, fichas: 3140 },
  { nome: "Marcela", entradas: 1, fichas: 2040 },
  { nome: "Tiago", entradas: 3, fichas: 410 },
  { nome: "Lívia", entradas: 1, fichas: 1820 },
  { nome: "Caio", entradas: 2, fichas: 1290 },
  { nome: "Rafa", entradas: 1, fichas: 1300 },
];
const BUYIN = 10000; // centavos

export function TelaMesa({ l, t }: { l: Idioma; t: Textos["telas"] }) {
  const pote = JOGADORES.reduce((s, j) => s + j.entradas, 0) * BUYIN;
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between">
        <p className="font-mpc-serif text-[26px] leading-none">{t.mesa}</p>
        <span className="flex items-center gap-1.5 rounded-full border border-mpc-salvia/30 bg-mpc-salvia/10 px-2 py-0.5 text-[11px] font-semibold text-mpc-salvia">
          <span className="size-1.5 rounded-full bg-mpc-salvia" aria-hidden />
          {t.aoVivo}
        </span>
      </div>
      <div className="mt-4 rounded-2xl border border-mpc-linha bg-mpc-noite-850/80 p-3.5">
        <p className="text-[11px] uppercase tracking-[0.12em] text-mpc-marfim-3">{t.pote}</p>
        <p className="mt-1 font-mpc-mono text-[28px] font-medium tabular-nums tracking-tight">{dinheiro(l, pote)}</p>
        <p className="text-[12px] text-mpc-marfim-3">
          {numero(l, (pote / BUYIN) * 1000)} {t.fichas} · {t.jogadores}
        </p>
      </div>
      <ul className="mt-3 divide-y divide-mpc-linha/70">
        {JOGADORES.slice(0, 5).map((j, i) => (
          <li key={j.nome} className="flex items-center gap-3 py-2">
            <span className="grid size-8 place-items-center rounded-full border border-mpc-ouro/40 font-mpc-mono text-[13px] text-mpc-ouro">{i + 1}</span>
            <span className="min-w-0 flex-1">
              <span className="block text-[14px] font-semibold leading-tight">{j.nome}</span>
              <span className="block font-mpc-mono text-[11px] tabular-nums text-mpc-marfim-3">{dinheiro(l, j.entradas * BUYIN)}</span>
            </span>
            <span className="rounded-full border border-mpc-linha-forte px-2.5 py-1 text-[11px] font-semibold">{t.rebuy}</span>
          </li>
        ))}
      </ul>
      <div className="mt-auto grid grid-cols-2 gap-2">
        <span className="flex items-center justify-center gap-1 rounded-full border border-mpc-linha-forte bg-mpc-marfim/5 py-2.5 text-[13px] font-semibold">
          <Mais className="size-4" /> {t.sentar}
        </span>
        <span className="rounded-full bg-mpc-marfim py-2.5 text-center text-[13px] font-semibold text-mpc-tinta">{t.fechar}</span>
      </div>
    </div>
  );
}

export function TelaContagem({ l, t }: { l: Idioma; t: Textos["telas"] }) {
  const total = JOGADORES.reduce((s, j) => s + j.fichas, 0);
  return (
    <div className="flex h-full flex-col">
      <p className="font-mpc-serif text-[26px] leading-none">{t.contagem}</p>
      <div className="mt-4 rounded-2xl border border-mpc-salvia/40 bg-mpc-salvia/10 p-3.5">
        <p className="text-[11px] uppercase tracking-[0.12em] text-mpc-marfim-3">{t.emJogo}</p>
        <p className="mt-1 font-mpc-mono text-[28px] font-medium tabular-nums tracking-tight">{numero(l, total)}</p>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-mpc-noite" aria-hidden>
          <div className="h-full w-full rounded-full bg-mpc-salvia" />
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-[13px] font-semibold text-mpc-salvia">
          <Check className="size-4" /> {t.batem}
        </p>
      </div>
      <ul className="mt-3 divide-y divide-mpc-linha/70">
        {JOGADORES.map((j) => (
          <li key={j.nome} className="flex items-center justify-between py-2.5">
            <span className="text-[14px] font-semibold">{j.nome}</span>
            <span className="w-24 rounded-lg border border-mpc-linha bg-mpc-noite/60 px-2.5 py-1 text-right font-mpc-mono text-[13px] tabular-nums">
              {numero(l, j.fichas)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const ACERTOS = [
  { de: "Tiago", para: "Bruno", valor: 11400, chave: { pt: "bruno@email.com", es: "bruno.mp", en: "@bruno" }, pago: true },
  { de: "Tiago", para: "Marcela", valor: 10400, chave: { pt: "(13) 98812-4471", es: "marcela.cvu", en: "@marcela" }, pago: false },
  { de: "Caio", para: "Lívia", valor: 4100, chave: { pt: "livia.reis@email.com", es: "livia.reis", en: "@livia" }, pago: false },
];

export function TelaAcerto({ l, t }: { l: Idioma; t: Textos["telas"] }) {
  return (
    <div className="flex h-full flex-col">
      <p className="font-mpc-serif text-[26px] leading-none">{t.quemPaga}</p>
      <ul className="mt-4 space-y-2.5">
        {ACERTOS.map((a) => (
          <li key={a.de + a.para} className="rounded-2xl border border-mpc-linha bg-mpc-noite-850/80 p-3">
            <div className="flex items-start justify-between gap-2">
              <p className="text-[13px] leading-snug">
                <span className="font-semibold">{a.de}</span> <span className="text-mpc-marfim-3">{t.paga}</span>{" "}
                <span className="font-semibold">{a.para}</span>
              </p>
              <span
                className={`grid size-5 shrink-0 place-items-center rounded-md border ${a.pago ? "border-mpc-salvia bg-mpc-salvia text-mpc-noite" : "border-mpc-linha-forte"}`}
                aria-label={a.pago ? t.pago : undefined}
              >
                {a.pago && <Check className="size-3.5" />}
              </span>
            </div>
            <p className="mt-1 font-mpc-mono text-[20px] font-medium tabular-nums">{dinheiro(l, a.valor)}</p>
            <p className="mt-1 truncate text-[11px] text-mpc-marfim-3">
              {t.pix}: <span className="text-mpc-marfim-2">{a.chave[l]}</span>
            </p>
          </li>
        ))}
      </ul>
      <span className="mt-auto flex items-center justify-center gap-1.5 rounded-full bg-mpc-marfim py-2.5 text-[13px] font-semibold text-mpc-tinta">
        <Compartilhar className="size-4" /> {t.copiar}
      </span>
      <Espadas className="mx-auto mt-3 size-4 text-mpc-marfim-3/50" />
    </div>
  );
}
