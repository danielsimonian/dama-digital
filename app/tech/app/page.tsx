import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { SitePage, ContactSection } from '@/components/ds/page';
import { Reveal } from '@/components/ds/reveal';
import { Eyebrow, SplitTitle } from '@/components/ds/primitives';
import { AppCard } from '@/components/ds/cards';
import { techApps } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'DAMA Apps — DAMA Tech',
  description: 'Os apps que a DAMA Tech está construindo: MyPokerClub, MyBabyMonitor e MyImpostor.',
};

export default function AppsPage() {
  return (
    <SitePage current="/tech" divisao="tech">
      <section className="border-b border-ds-line">
        <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16 lg:px-8">
          <Link href="/tech" className="ds-annot inline-flex min-h-11 items-center gap-2 uppercase hover:text-ds-fg">
            <ArrowLeft className="size-3.5" strokeWidth={1.5} aria-hidden /> DAMA Tech
          </Link>
          <Reveal className="mt-6">
            <Eyebrow index="00">DAMA Apps</Eyebrow>
            <SplitTitle as="h1" size="display" top="Apps que a gente está construindo" bottom="nossos produtos, do zero à loja" className="mt-6" />
            <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-ds-muted md:text-lg">
              Produtos próprios, feitos do mesmo jeito que a gente faz para os clientes: design, código e testes com gente de
              verdade antes de chegar à App Store e ao Google Play.
            </p>
            <p className="ds-annot mt-6">{String(techApps.length).padStart(2, '0')} apps · em teste</p>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-ds-line">
        <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16 lg:px-8">
          <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
            {techApps.map((a, i) => (
              <AppCard key={a.slug} app={a} index={i} />
            ))}
          </div>
        </div>
      </section>

      <ContactSection index="01" divisao="tech" top="Tem um app na cabeça?" bottom="a gente tira do papel com você" />
    </SitePage>
  );
}
