import type { Metadata } from 'next';
import { Source_Sans_3, Playfair_Display, Montserrat } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Chatbot from '@/personal-chatbot/Chatbot';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { SITE } from '@/utils/constants';

const sourceSans = Source_Sans_3({ subsets: ['latin'], variable: '--font-sans' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-serif' });
const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-accent' });

export const metadata: Metadata = {
  title:       SITE.title,
  description: SITE.description,
  keywords:    'IT Management, BPR, FMS Delhi, Management Consultant, e-Governance, MIS, Professor, University of Delhi',
  authors:     [{ name: 'Prof. M.L. Singla' }],
  openGraph: {
    title:       SITE.title,
    description: SITE.description,
    type:        'website',
    siteName:    'Prof. M.L. Singla',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`scroll-smooth ${sourceSans.variable} ${playfair.variable} ${montserrat.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased bg-background text-foreground transition-colors duration-300">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <Chatbot />
        </ThemeProvider>
      </body>
    </html>
  );
}
