import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import { siteName, siteUrl } from '@/constants/site';
import ContactDrawer from '@/components/ContactDrawer';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import JsonLd from '@/components/JsonLd';
import { siteGraph } from '@/lib/structuredData';
import './globals.css';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' });
const title = 'SETU Design Concepts | Architecture, Interior Design & PMC';
const description =
  'SETU Design Concepts is an architecture, interior design and project management consultancy in India. One accountable team, from site analysis to handover.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    siteName,
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={geist.variable}>
        {children}
        <ContactDrawer />
        <JsonLd data={siteGraph()} />
        <GoogleAnalytics />
      </body>
    </html>
  );
}

