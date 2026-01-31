// app/layout.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'New Seva Foundation | Serving Humanity Since 2010',
  description: 'New Seva Foundation is a non-profit organization dedicated to education, healthcare, and community development. Join us in making a difference.',
  keywords: 'NGO, charity, donation, volunteer, education, healthcare, India',
  authors: [{ name: 'New Seva Foundation' }],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://newseva.org',
    title: 'New Seva Foundation',
    description: 'Transforming lives through education and healthcare',
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'New Seva Foundation',
    description: 'Join us in serving humanity',
    images: ['/twitter-image.png'],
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
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#10B981" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'NGO',
              name: 'New Seva Foundation',
              url: 'https://newseva.org',
              logo: 'https://newseva.org/logo.png',
              description: 'Non-profit organization serving humanity',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Delhi',
                addressRegion: 'Delhi',
                addressCountry: 'IN',
              },
            }),
          }}
        />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}