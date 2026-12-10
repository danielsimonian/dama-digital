import type { Documento } from "../_lib/legal";
import type { Textos } from "../_lib/textos";
import { Cabecalho, Rodape } from "./moldura";

export function PaginaDocumento({ t, d }: { t: Textos; d: Documento }) {
  return (
    <>
      <Cabecalho t={t} />
      <main className="mx-auto max-w-3xl px-4 py-16 md:px-6 lg:py-24">
        <h1 className="font-mpc-serif text-[44px] leading-none tracking-tight sm:text-[56px]">{d.titulo}</h1>
        <p className="mt-4 font-mpc-mono text-[12px] uppercase tracking-[0.12em] text-mpc-marfim-3">{d.atualizado}</p>
        <div className="mt-12 space-y-10">
          {d.secoes.map((s) => (
            <section key={s.h}>
              <h2 className="text-[19px] font-semibold">{s.h}</h2>
              <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-mpc-marfim-2">
                {s.p.map((p) => <p key={p}>{p}</p>)}
              </div>
            </section>
          ))}
        </div>
      </main>
      <Rodape t={t} />
    </>
  );
}
