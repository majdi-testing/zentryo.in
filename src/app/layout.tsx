import type { Metadata } from 'next';
import Script from 'next/script';
import { Archivo, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { QuickContact } from '@/components/layout/quick-contact';
import { WhatsAppButton } from '@/components/layout/whatsapp-button';
import { ColorProvider } from '@/providers/color-provider';
import { siteConfig } from '@/config/site';
import { buildCatalogMenu } from '@/lib/catalog/menu';
import { buildOrganizationSchema, buildWebsiteSchema } from '@/lib/seo';

const archivo = Archivo({
  variable: '--font-archivo',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: '--font-ibm-plex-mono',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Gas Turbine Spares & Industrial Automation Supplier`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  applicationName: siteConfig.name,
  alternates: {
    canonical: siteConfig.url,
    languages: { en: siteConfig.url, 'x-default': siteConfig.url },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Gas Turbine Spares & Industrial Automation Supplier`,
    description: siteConfig.description,
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: `${siteConfig.name} gas turbine & industrial supply` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} — Gas Turbine Spares & Industrial Automation Supplier`,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48', type: 'image/x-icon' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'G7Q_wTEG_iC6lOlDGclfkXsH7bxMnsV1Xe2IMcj0JOc',
    other: {
      'msvalidate.01': 'E1E64F0FCCFA9615FDB6815A1B0F07BF',
    },
  },
  category: 'Industrial Automation, Gas Turbines & Engineering Supply',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const catalogMenu = buildCatalogMenu();
  const globalSchema = {
    '@context': 'https://schema.org',
    '@graph': [buildOrganizationSchema(), buildWebsiteSchema()],
  };

  return (
    <html lang="en" className={`${archivo.variable} ${ibmPlexMono.variable}`}>
      <body className="min-h-screen flex flex-col bg-background text-foreground font-sans antialiased">
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-M2STXM72"
          strategy="afterInteractive"
        />
        <Script id="gtm-datalayer-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "zwgw8l4u1b");`}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalSchema).replace(/</g, '\\u003c') }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:bg-primary focus:text-white focus:border focus:border-accent"
        >
          Skip to content
        </a>
        <ColorProvider>
          <Header catalogMenu={catalogMenu} />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <QuickContact />
          <WhatsAppButton />
        </ColorProvider>
      </body>
    </html>
  );
}
