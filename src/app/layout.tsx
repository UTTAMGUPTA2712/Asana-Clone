import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.scss';
import ReduxProvider from '@/store/provider';
import { SidebarLayout } from '@/layout/Sidebar';
import { AuthProvider } from '@/utils/authProvider';
const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Asana',
  description: 'Asana app clone',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <ReduxProvider>
            <SidebarLayout>{children}</SidebarLayout>
          </ReduxProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
