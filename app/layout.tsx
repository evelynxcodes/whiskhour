import type { Metadata } from 'next';
import { Nunito, Playfair_Display } from 'next/font/google';
import './globals.css';

const nunito = Nunito({
  variable: '--font-nunito',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Daily Brew & Bake — Your Cozy Productivity Journal',
  description: 'A warm, matcha-inspired journal for tasks, moods, and daily quotes.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Daily Brew & Bake',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${nunito.variable} ${playfair.variable} h-full`}>
      <head>
        <meta name="theme-color" content="#3D9E22" />
        <link rel="apple-touch-icon" href="/icon.png" />
      </head>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
