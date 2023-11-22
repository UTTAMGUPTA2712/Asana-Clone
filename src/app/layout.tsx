import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import CreateProvider from '@/store/provider';
import Link from 'next/link';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Asana',
  description: 'Asana app clone',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <main>
          <Link href='/home'>Home</Link>
          <Link href='/login'>Login</Link>
        </main>
        <CreateProvider>
          {children}
        </CreateProvider>
      </body>
    </html>
  );
}
