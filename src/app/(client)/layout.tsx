import type { Metadata } from 'next';
import { Be_Vietnam_Pro, Inter, JetBrains_Mono } from 'next/font/google';
import localFont from 'next/font/local';
import '@/app/globals.css';
// Import in your main component or layout
import 'lenis/dist/lenis.css';

import SmoothScrolling from '@/components/providers/LenisProvider';
import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';
import ReactQueryProvider from '@/components/providers/ReactQueryProvider';
import LoadingProvider from '@/components/providers/LoadingProvider';

// const blauer = localFont({
//   src: [
//     {
//       path: "../../public/fonts/Blauer-Regular.woff2",
//       weight: "400",
//       style: "normal",
//     },
//     {
//       path: "../../public/fonts/Blauer-Bold.woff2",
//       weight: "700",
//       style: "normal",
//     },
//   ],
//   variable: "--font-primary",
// });

const inter = Inter({
  subsets: ['latin'],
  weight: ['100', '300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-primary',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-mono',
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['latin'],
  weight: ['100', '300', '400', '500', '600', '700'],
  variable: '--font-secondary',
});

export const metadata: Metadata = {
  title: {
    template: '%s | Aloha Vista',
    default:
      'Aloha Vista — Professional B2B Networking & Event Management',
  },
  description:
    'Aloha Vista creates meaningful business connections through exclusive networking events, VIP membership, and strategic partnership opportunities. Join our professional B2B network and grow your business through quality connections.',
  keywords: [
    'B2B Networking',
    'Business Events',
    'Professional Networking',
    'VIP Membership',
    'Partnership Opportunities',
    'Business Growth',
    'Strategic Connections',
    'Event Management',
  ],
  authors: [{ name: 'Aloha Vista' }],
  metadataBase: new URL('https://alohavista.com'),
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/new-favicon.ico',
  },
    openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Aloha Vista',
    title: 'Aloha Vista — Professional B2B Networking & Event Management',
    description:
      'Aloha Vista creates meaningful business connections through exclusive networking events, VIP membership, and strategic partnership opportunities.',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@alohavista',
    creator: '@alohavista',
    title: 'Aloha Vista — Professional B2B Networking & Event Management',
    description:
      'Aloha Vista creates meaningful business connections through exclusive networking events, VIP membership, and strategic partnership opportunities.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`  ${inter.variable} ${beVietnamPro.variable} ${jetbrains.variable} antialiased font-sans`}>
        <LoadingProvider>
          <ReactQueryProvider>
            <SmoothScrolling>
              <Header />
              <div className="relative z-10 flex flex-col min-h-screen bg-white">
                {children}
              </div>
              <Footer />
            </SmoothScrolling>
          </ReactQueryProvider>
        </LoadingProvider>
      </body>
    </html>
  );
}
