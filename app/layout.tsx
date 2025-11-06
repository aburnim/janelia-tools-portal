import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { GA_MEASUREMENT_ID } from '@/lib/analytics';
import Script from 'next/script';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Janelia Research Tools & Datasets Portal',
  description:
    'Discover and explore cutting-edge research tools, datasets, and innovations from the Janelia Research Campus. Browse software, laboratory tools, reagents, model organisms, and open-source solutions for scientific research.',
  keywords: [
    'Janelia',
    'research tools',
    'neuroscience',
    'microscopy',
    'scientific software',
    'open science',
    'HHMI',
  ],
  authors: [{ name: 'Janelia Research Campus' }],
  openGraph: {
    type: 'website',
    title: 'Janelia Research Tools & Datasets Portal',
    description:
      'Discover cutting-edge research tools and datasets from Janelia Research Campus',
    siteName: 'Janelia Research Tools Portal',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            />
            <Script
              id="google-analytics"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${GA_MEASUREMENT_ID}', {
                    page_path: window.location.pathname,
                  });
                `,
              }}
            />
          </>
        )}
      </head>
      <body className={`${inter.className} flex flex-col min-h-screen`}>
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
