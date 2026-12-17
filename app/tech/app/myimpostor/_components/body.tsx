import { Head, Odd } from "./head"
import { SecretCard } from "./secret-card"
import type { MyImpostorTexts } from "../_lib/textos"

const C = { yellow: "#FFD83D", violet: "#7057CB", orchid: "#E77CF5", raspberry: "#F0537A" }

/** Everything between the menu and the footer. Same file on danielsimonian.dev and on the DAMA site. */
export function MyImpostorBody({ t, appUrl }: { t: MyImpostorTexts; appUrl: string }) {
  const art = [
    <Head key="1" color={C.orchid} asleep />,
    <svg key="2" className="clock" viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="100" fill="#121B2D" />
      <circle cx="100" cy="100" r="82" fill="none" stroke="#283552" strokeWidth="14" />
      <circle cx="100" cy="100" r="82" fill="none" stroke={C.yellow} strokeWidth="14" strokeLinecap="round" pathLength="100" strokeDasharray="70 100" transform="rotate(-90 100 100)" />
      <text x="100" y="116" textAnchor="middle">2:07</text>
    </svg>,
    [4, 7, 2].map((b) => <Head key={b} color={C.yellow} outline={C.raspberry} beat={b} />),
    <Head key="4" color={C.raspberry} beat={1} />,
  ]
  return (
    <main>
      <header id="topo" className="block yellow hero">
        <div className="wrap">
          <h1>
            <Odd>{t.hero.title}</Odd>
          </h1>
          <div className="sub">
            <p className="lead">{t.hero.text}</p>
            <div>
              <div className="cta">
                <a className="btn ink" href={appUrl}>{t.hero.cta}</a>
                <a className="btn line" href="#rodada">{t.nav.how}</a>
              </div>
              <p className="note">{t.hero.note}</p>
            </div>
          </div>
          <div className="crowd">
            {[0, 3, 5, 1, 8, 2, 6].map((b) => (
              <Head key={b} color={C.violet} outline={C.yellow} beat={b} />
            ))}
          </div>
        </div>
      </header>

      <section className="band">
        <div className="wrap try">
          <div>
            <h2>
              <Odd>{t.try.title}</Odd>
            </h2>
            <p className="lead muted">{t.try.text}</p>
          </div>
          <SecretCard t={t.try} />
        </div>
      </section>

      <section id="rodada" className="band" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2>
            <Odd>{t.round.title}</Odd>
          </h2>
          <ol className="steps">
            {t.round.steps.map((s, i) => (
              <li key={s.title} className={`step s${i + 1}`}>
                <span className="n">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <div className="art">{art[i]}</div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap score">
          <div>
            <h2>
              <Odd>{t.score.title}</Odd>
            </h2>
            <p className="lead muted">{t.score.text}</p>
          </div>
          <table>
            <thead>
              <tr>
                <th scope="col">{t.score.head[0]}</th>
                <th scope="col">{t.score.head[1]}</th>
                <th scope="col">{t.score.head[2]}</th>
              </tr>
            </thead>
            <tbody>
              {t.score.rows.map((r) => (
                <tr key={r.end}>
                  <th scope="row">{r.end}</th>
                  <td>{r.impostor ? <span className="pt i">+{r.impostor}</span> : <span className="zero">0</span>}</td>
                  <td>{r.others ? <span className="pt o">+{r.others}</span> : <span className="zero">0</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="recursos" className="band" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2>
            <Odd>{t.features.title}</Odd>
          </h2>
          <dl className="feats">
            {t.features.items.map((f) => (
              <div key={f.title}>
                <dt>{f.title}</dt>
                <dd>{f.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="instalar" className="block install">
        <div className="wrap grid">
          <div>
            <h2>
              <Odd>{t.install.title}</Odd>
            </h2>
            <p className="lead">{t.install.text}</p>
          </div>
          {t.install.systems.map((s) => (
            <div key={s.name}>
              <h3>{s.name}</h3>
              <ol>
                {s.steps.map((p, i) => (
                  <li key={p}>
                    <span>{i + 1}</span>
                    {p}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      <section id="duvidas" className="band">
        <div className="wrap faq">
          <h2>{t.faq.title}</h2>
          <div>
            {t.faq.items.map((f) => (
              <details key={f.q}>
                <summary>
                  {f.q}
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 4v16M4 12h16" />
                  </svg>
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="block yellow end">
        <h2>
          <Odd>{t.final.title}</Odd>
        </h2>
        <a className="btn ink" href={appUrl}>{t.hero.cta}</a>
        <Head color={C.raspberry} outline={C.yellow} beat={3} crown />
      </section>
    </main>
  )
}
