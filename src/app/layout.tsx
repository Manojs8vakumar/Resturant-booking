import type { Metadata } from 'next';
import { Anton, Archivo, Plus_Jakarta_Sans, Caveat } from 'next/font/google';
import './globals.css';

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-anton',
  display: 'swap',
});

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800', '900'],
  variable: '--font-archivo',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-script',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'The Wok — Chinese Kitchen & Cocktail Bar by the Sea',
  description:
    'A coastal Chinese kitchen & cocktail bar: rotating signature table, live wok fire, hand-pleated dim sum, 3D menu book, and oceanfront table reservations.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${archivo.variable} ${jakarta.variable} ${caveat.variable}`}
    >
      <body className="bg-white text-[#1a120f] antialiased selection:bg-[#b8122f] selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
