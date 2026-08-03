import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Omnas Labs — Private Software R&D Studio',
  description:
    'Omnas Labs is a private software research and development studio that architects and scales high-performance web applications and digital infrastructure for select private stakeholders.',
  keywords: [
    'software R&D',
    'software engineering',
    'web applications',
    'digital infrastructure',
    'bespoke software',
    'Omnas Labs',
  ],
  robots: 'noindex, nofollow',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased bg-gray-950 text-gray-400`}>
        {children}
      </body>
    </html>
  );
}
