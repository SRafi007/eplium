import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

// Configure Inter font with specific weights
const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-inter',
  display: 'swap',
});

// Metadata configuration for SEO
export const metadata: Metadata = {
  title: {
    default: 'Eplium - Custom Web, App & Software Development',
    template: '%s | Eplium',
  },
  description:
    'Eplium builds custom web applications, mobile apps, and software solutions — paired with results-driven digital marketing. We turn ideas into products that grow.',
  keywords: [
    'web development',
    'app development',
    'custom software',
    'digital marketing',
    'SEO services',
    'UI/UX design',
    'mobile app development',
    'e-commerce development',
    'full stack development',
    'social media marketing',
    'branding',
    'growth strategy',
  ],
  authors: [{ name: 'Eplium' }],
  creator: 'Eplium',
  publisher: 'Eplium',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://eplium.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://eplium.com',
    siteName: 'Eplium',
    title: 'Eplium - Custom Web, App & Software Development',
    description:
      'We build custom web apps, mobile apps, and software — paired with digital marketing that drives real growth.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Eplium - Build. Launch. Grow.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Eplium - Custom Web, App & Software Development',
    description:
      'We build custom web apps, mobile apps, and software — paired with digital marketing that drives real growth.',
    images: ['/twitter-image.jpg'],
    creator: '@eplium',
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
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/site.webmanifest',
};

// Viewport configuration
export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0a0a0a',
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={inter.className}>

        {/* Navigation */}
        <Navigation />

        {/* Main content */}
        <main id="main-content" className="min-h-screen">
          {children}
        </main>

        {/* Footer */}
        <Footer />

        {/* Schema.org JSON-LD for Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Eplium',
              url: 'https://eplium.com',
              logo: 'https://eplium.com/logo/eplium_logo.png',
              description:
                'Custom web development, app development, software solutions, and digital marketing services',
              foundingDate: '2024',
              sameAs: [
                'https://www.linkedin.com/company/eplium',
                'https://twitter.com/eplium',
                'https://github.com/eplium',
              ],
              contactPoint: {
                '@type': 'ContactPoint',
                contactType: 'Customer Service',
                email: 'support@eplium.com',
                telephone: '+8801325006699',
                availableLanguage: ['en'],
              },
              address: {
                '@type': 'PostalAddress',
                addressCountry: 'BD',
              },
              areaServed: 'Worldwide',
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Services',
                itemListElement: [
                  {
                    '@type': 'Offer',
                    itemOffered: {
                      '@type': 'Service',
                      name: 'Custom Web Development',
                      description: 'Bespoke websites and web applications built to perform',
                    },
                  },
                  {
                    '@type': 'Offer',
                    itemOffered: {
                      '@type': 'Service',
                      name: 'Custom App Development',
                      description: 'Native and cross-platform mobile apps for iOS and Android',
                    },
                  },
                  {
                    '@type': 'Offer',
                    itemOffered: {
                      '@type': 'Service',
                      name: 'Custom Software Development',
                      description: 'Tailored software solutions built around your business needs',
                    },
                  },
                  {
                    '@type': 'Offer',
                    itemOffered: {
                      '@type': 'Service',
                      name: 'Digital Marketing',
                      description: 'SEO, social media, branding, and growth strategy services',
                    },
                  },
                ],
              },
            }),
          }}
        />
      </body>
    </html>
  );
}
