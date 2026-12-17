import Image from 'next/image';
import Link from 'next/link';
import { MyImpostorBody } from './_components/body';
import { textos as t } from './_lib/textos';

const APP_URL = 'https://myimpostor.vercel.app';

// Corpo e estilos são cópia da LP em danielsimonian-dev (components/apps/myimpostor).
export default function MyImpostorPage() {
  return (
    <>
      <nav aria-label="Principal">
        <div className="wrap">
          <a className="brand" href="#topo">
            <Image src="/apps/myimpostor.png" alt="" width={36} height={36} />
            <span>MyImpostor</span>
          </a>
          <div className="links">
            <a href="#rodada">{t.nav.how}</a>
            <a href="#recursos">{t.nav.features}</a>
            <a href="#instalar">{t.nav.install}</a>
            <a href="#duvidas">{t.nav.faq}</a>
          </div>
          <a className="btn" href={APP_URL}>
            {t.nav.open}
          </a>
        </div>
      </nav>

      <MyImpostorBody t={t} appUrl={APP_URL} />

      <footer>
        <div className="wrap">
          <span>© 2026 MyImpostor</span>
          <span>{t.footer.works}</span>
          <Link href="/tech/app">Um app de Daniel Simonian · DAMA Digital</Link>
        </div>
      </footer>
    </>
  );
}
