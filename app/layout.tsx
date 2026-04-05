import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import LenisProvider from '@/components/LenisProvider';

const inter = Inter({ subsets: ['latin'], weight: ['300','400','600','700','900'] });

export const metadata: Metadata = {
  title: 'Ember & Crust — Fine Dining',
  description: 'A premium cinematic restaurant experience. Crafted with fire, seasoned with soul.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="bg-[#050505]">
      <body className={`${inter.className} text-white antialiased`}>
        <LenisProvider>
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
