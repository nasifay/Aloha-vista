import type { Metadata } from 'next';
import { Be_Vietnam_Pro } from 'next/font/google';
import '@/app/globals.css';
import 'lenis/dist/lenis.css';

import SmoothScrolling from '@/components/providers/LenisProvider';
import Header from '@/components/layouts/Header';
import ReactQueryProvider from '@/components/providers/ReactQueryProvider';
import LoadingProvider from '@/components/providers/LoadingProvider';

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['latin'],
  weight: ['100', '300', '400', '500', '600', '700'],
  variable: '--font-secondary',
});

export const metadata: Metadata = {
  title: {
    template: '%s | Aloha Vista Admin',
    default: 'Aloha Vista Admin',
  },
    robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${beVietnamPro.variable} antialiased font-sans bg-white`}
      >
        <LoadingProvider>
          <ReactQueryProvider>
            <SmoothScrolling>
              {/* <Header /> */}
              {children}
            </SmoothScrolling>
          </ReactQueryProvider>
        </LoadingProvider>
      </body>
    </html>
  );
}
