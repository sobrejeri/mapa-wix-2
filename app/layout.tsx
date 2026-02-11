import './globals.css';
import type { Metadata } from 'next';
import { SWRegister } from './sw-register';

export const metadata: Metadata = {
  title: 'Giro Jeri',
  description: 'Marketplace de corridas e passeios em Jericoacoara',
  manifest: '/manifest.webmanifest'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body><SWRegister />{children}</body>
    </html>
  );
}
