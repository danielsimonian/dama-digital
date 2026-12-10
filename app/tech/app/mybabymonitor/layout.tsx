import type { Metadata, Viewport } from 'next';
import { Fredoka, Nunito } from 'next/font/google';
import './mybabymonitor.css';

const fredoka = Fredoka({ variable: '--font-mbm-fredoka', weight: ['500', '600'], subsets: ['latin'], display: 'swap' });
const nunito = Nunito({ variable: '--font-mbm-nunito', weight: ['400', '600', '700', '800'], subsets: ['latin'], display: 'swap' });

export const viewport: Viewport = { themeColor: '#0B0D1E' };

export const metadata: Metadata = {
  title: 'MyBabyMonitor · Seu celular parado vira babá eletrônica',
  description:
    'Transforme um celular parado em babá eletrônica: som e imagem do quarto do bebê direto no seu celular, pelo Wi-Fi de casa.',
  icons: { icon: '/apps/mybabymonitor.png', apple: '/apps/mybabymonitor.png' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div className={`mbm ${fredoka.variable} ${nunito.variable} min-h-[100dvh]`}>{children}</div>;
}
