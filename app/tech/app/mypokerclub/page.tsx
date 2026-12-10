import type { Idioma } from "./_lib/config";
import { APP_URL } from "./_lib/config";
import { textos } from "./_lib/textos";
import { Cabecalho, Rodape } from "./_components/moldura";
import { Celular, TelaAcerto, TelaContagem, TelaMesa } from "./_components/telas";
import { Seta } from "./_components/icones";

export default function Inicio() {
  const l: Idioma = "pt";
  const t = textos[l];
  const telas = [
    <TelaMesa key="m" l={l} t={t.telas} />,
    <TelaContagem key="c" l={l} t={t.telas} />,
    <TelaAcerto key="a" l={l} t={t.telas} />,
  ];

  return (
    <>
      <Cabecalho t={t} ancoras />
      <main>
        {/* topo: texto à esquerda, o app à direita */}
        <section className="mpc-brilho overflow-hidden">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-20 pt-14 md:px-6 lg:grid-cols-[1.1fr_1fr] lg:pb-28 lg:pt-20">
            <div>
              <p className="mpc-rotulo">{t.hero.selo}</p>
              <h1 className="mt-5 font-mpc-serif text-[44px] leading-[1.02] tracking-tight sm:text-[60px] lg:text-[72px]">
                {t.hero.titulo} <em className="text-mpc-marfim-2">{t.hero.destaque}</em>
              </h1>
              <p className="mt-6 max-w-[52ch] text-[17px] leading-relaxed text-mpc-marfim-2">{t.hero.texto}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={APP_URL} className="mpc-botao mpc-botao-leite">
                  {t.hero.cta} <Seta className="size-4" />
                </a>
                <a href="#instalar" className="mpc-botao mpc-botao-vidro">{t.hero.secundario}</a>
              </div>
              <p className="mt-4 text-[13px] text-mpc-marfim-3">{t.hero.nota}</p>
            </div>
            <div className="relative flex justify-center lg:justify-end">
              <Celular rotulo={t.telas.quemPaga} className="lg:mr-8 lg:rotate-[2deg]">
                {telas[2]}
              </Celular>
            </div>
          </div>
        </section>

        {/* como funciona: zigue-zague */}
        <section className="border-t border-mpc-linha/60">
          <div className="mx-auto max-w-6xl px-4 py-20 md:px-6 lg:py-28">
            <p className="mpc-rotulo">{t.como.rotulo}</p>
            <h2 className="mt-4 max-w-2xl font-mpc-serif text-[36px] leading-[1.05] tracking-tight sm:text-[48px]">{t.como.titulo}</h2>
            <ol className="mt-16 space-y-20 lg:space-y-28">
              {t.como.passos.map((p, i) => (
                <li key={p.titulo} className="grid items-center gap-10 lg:grid-cols-2">
                  <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                    <p className="font-mpc-mono text-[13px] tabular-nums text-mpc-ouro">0{i + 1}</p>
                    <h3 className="mt-3 font-mpc-serif text-[32px] leading-tight">{p.titulo}</h3>
                    <p className="mt-4 max-w-[46ch] text-[16px] leading-relaxed text-mpc-marfim-2">{p.texto}</p>
                  </div>
                  <Celular rotulo={p.titulo}>{telas[i]}</Celular>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* recursos: lista com fios, sem cartões */}
        <section id="recursos" className="scroll-mt-16 border-t border-mpc-linha/60 bg-mpc-noite-850/40">
          <div className="mx-auto max-w-6xl px-4 py-20 md:px-6 lg:py-28">
            <p className="mpc-rotulo">{t.recursos.rotulo}</p>
            <h2 className="mt-4 font-mpc-serif text-[36px] leading-[1.05] tracking-tight sm:text-[48px]">{t.recursos.titulo}</h2>
            <dl className="mt-12 grid gap-x-12 sm:grid-cols-2">
              {t.recursos.itens.map((r) => (
                <div key={r.titulo} className="border-t border-mpc-linha py-6">
                  <dt className="text-[17px] font-semibold">{r.titulo}</dt>
                  <dd className="mt-2 text-[15px] leading-relaxed text-mpc-marfim-2">{r.texto}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* instalar */}
        <section id="instalar" className="scroll-mt-16 border-t border-mpc-linha/60">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 md:px-6 lg:grid-cols-[1fr_1.2fr] lg:py-28">
            <div>
              <p className="mpc-rotulo">{t.instalar.rotulo}</p>
              <h2 className="mt-4 font-mpc-serif text-[36px] leading-[1.05] tracking-tight sm:text-[48px]">{t.instalar.titulo}</h2>
              <p className="mt-5 max-w-[46ch] text-[16px] leading-relaxed text-mpc-marfim-2">{t.instalar.texto}</p>
              <a href={APP_URL} className="mpc-botao mpc-botao-leite mt-8">
                {t.hero.cta} <Seta className="size-4" />
              </a>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              {[t.instalar.iphone, t.instalar.android].map((s) => (
                <div key={s.nome} className="rounded-3xl border border-mpc-linha bg-mpc-noite-850/60 p-6">
                  <h3 className="font-mpc-serif text-[28px] leading-none">{s.nome}</h3>
                  <ol className="mt-5 space-y-4">
                    {s.passos.map((p, i) => (
                      <li key={p} className="flex gap-3 text-[15px] leading-snug text-mpc-marfim-2">
                        <span className="grid size-6 shrink-0 place-items-center rounded-full border border-mpc-ouro/50 font-mpc-mono text-[12px] text-mpc-ouro">
                          {i + 1}
                        </span>
                        {p}
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* dúvidas */}
        <section id="duvidas" className="scroll-mt-16 border-t border-mpc-linha/60 bg-mpc-noite-850/40">
          <div className="mx-auto max-w-3xl px-4 py-20 md:px-6 lg:py-28">
            <p className="mpc-rotulo">{t.duvidas.rotulo}</p>
            <h2 className="mt-4 font-mpc-serif text-[36px] leading-[1.05] tracking-tight sm:text-[48px]">{t.duvidas.titulo}</h2>
            <div className="mt-10 divide-y divide-mpc-linha border-y border-mpc-linha">
              {t.duvidas.itens.map((d) => (
                <details key={d.p} className="group py-5">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-semibold [&::-webkit-details-marker]:hidden">
                    {d.p}
                    <span aria-hidden className="text-mpc-marfim-3 transition-transform duration-200 group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 max-w-[60ch] text-[15px] leading-relaxed text-mpc-marfim-2">{d.r}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* chamada final */}
        <section className="mpc-brilho border-t border-mpc-linha/60">
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-4 py-20 md:flex-row md:items-end md:justify-between md:px-6 lg:py-28">
            <h2 className="font-mpc-serif text-[48px] leading-none tracking-tight sm:text-[64px]">{t.final.titulo}</h2>
            <a href={APP_URL} className="mpc-botao mpc-botao-leite">
              {t.final.cta} <Seta className="size-4" />
            </a>
          </div>
        </section>
      </main>
      <Rodape t={t} />
    </>
  );
}
