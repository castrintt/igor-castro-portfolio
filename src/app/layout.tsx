import type { Metadata } from 'next';
import {
  Cinzel,
  Cormorant_Garamond,
  Imprima,
  Libre_Baskerville,
  Oswald,
  Source_Code_Pro,
} from 'next/font/google';
import type { ReactNode } from 'react';
import { LocaleProvider } from '@/context/LocaleContext';
import './globals.css';

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-cinzel',
  display: 'swap',
});

const imprima = Imprima({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-imprima',
  display: 'swap',
});

const sourceCodePro = Source_Code_Pro({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-source-code-pro',
  display: 'swap',
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const libreBaskerville = Libre_Baskerville({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-baskerville',
  display: 'swap',
});

const oswald = Oswald({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-oswald',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Igor de Castro Abrahão — Senior Full-Stack Engineer',
  description:
    'Portfólio de Igor de Castro Abrahão: plataformas SaaS multi-tenant, arquitetura limpa, segurança OWASP/MASVS, AgTech, HealthTech e FinTech.',
  keywords: [
    'Igor de Castro Abrahão',
    'Senior Full-Stack Engineer',
    'TypeScript',
    'Next.js',
    'React',
    'React Native',
    'PostgreSQL',
    'Supabase',
    'OWASP',
  ],
  openGraph: {
    title: 'Igor de Castro Abrahão — Senior Full-Stack Engineer',
    description:
      'Plataformas SaaS Web e Mobile seguras e de alta escala com TypeScript, React, Next.js, Node.js e PostgreSQL/RLS.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${cinzel.variable} ${imprima.variable} ${sourceCodePro.variable} ${cormorantGaramond.variable} ${libreBaskerville.variable} ${oswald.variable}`}
    >
      <body className="min-h-screen bg-obsidian text-parchment antialiased selection:bg-pale-gold selection:text-obsidian">
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
