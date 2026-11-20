import type { Metadata } from 'next';
import { Sora, Press_Start_2P, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const sora = Sora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sora',
  display: 'swap',
});

const pressStart2P = Press_Start_2P({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-pixel',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Dyan Fahrur Rozie — Digital Marketing Specialist',
  description:
    'Performance marketing & SEO portfolio of Dyan Fahrur Rozie. 11+ years driving measurable growth across Meta Ads, Google Ads, TikTok Ads, CPAS, and Technical SEO.',
  openGraph: {
    title: 'Dyan Fahrur Rozie — Digital Marketing Specialist',
    description:
      'Performance marketing & SEO portfolio of Dyan Fahrur Rozie. 11+ years driving measurable growth across Meta Ads, Google Ads, TikTok Ads, CPAS, and Technical SEO.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dyan Fahrur Rozie — Digital Marketing Specialist',
    description:
      'Performance marketing & SEO portfolio of Dyan Fahrur Rozie. 11+ years driving measurable growth across Meta Ads, Google Ads, TikTok Ads, CPAS, and Technical SEO.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${pressStart2P.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#060a17] text-[#eef1fa] font-sans antialiased selection:bg-[#ff5a26]/30 selection:text-white overflow-x-hidden"
      >
        {children}
      </body>
    </html>
  );
}
