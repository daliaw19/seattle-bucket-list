import type { Metadata } from 'next';
import { Crimson_Text, DM_Sans } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';

const displayFont = Crimson_Text({
  weight: ['400', '600', '700'],
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const bodyFont = DM_Sans({
  weight: ['400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Our Seattle Bucket List',
  description: 'A digital scrapbook of Pacific Northwest adventures',
  robots: 'noindex, nofollow',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={cn(displayFont.variable, bodyFont.variable)}>
      <body className="font-body bg-sand-50 text-mountain-900 antialiased">
        {children}
      </body>
    </html>
  );
}
