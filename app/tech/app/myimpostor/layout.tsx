import type { Metadata, Viewport } from 'next';
import { Gloock, Hanken_Grotesk } from 'next/font/google';
import { textos } from './_lib/textos';
import './myimpostor.css';

const hanken = Hanken_Grotesk({ variable: '--font-mi-hanken', subsets: ['latin'], display: 'swap' });
const gloock = Gloock({ variable: '--font-mi-gloock', weight: '400', subsets: ['latin'], display: 'swap' });

export const viewport: Viewport = { themeColor: '#121B2D' };

export const metadata: Metadata = {
  title: textos.meta.title,
  description: textos.meta.description,
  icons: { icon: '/apps/myimpostor.png', apple: '/apps/myimpostor.png' },
  openGraph: { title: textos.meta.title, description: textos.meta.description, siteName: 'MyImpostor', type: 'website', locale: 'pt_BR' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div className={`mimp ${hanken.variable} ${gloock.variable} min-h-[100dvh]`}>{children}</div>;
}
