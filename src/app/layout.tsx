import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.scss';
import ReduxProvider from '@/store/provider';
import { AppBar } from '@/components/AppBar';
import { SideDrawer } from '@/components/SideDrawer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Asana',
  description: 'Asana app clone',
};

export default function RootLayout({children}: {children: React.ReactNode}) {

  return (
    <html lang="en">
      <body className={inter.className}>
        <ReduxProvider>
          <div id='base-layout'>
            <div id='app-bar-layout'>
            <AppBar />
            </div>
            <div id='side-drawer-layout'>
            <SideDrawer/>
            </div>
            {children}
          </div>
        </ReduxProvider>
      </body>
    </html>
  );
}
