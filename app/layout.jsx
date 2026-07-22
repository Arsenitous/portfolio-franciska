import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PageTransitionWrapper from '@/components/layout/PageTransitionWrapper';

export const metadata = {
  title: 'Franciska Angelica — Graphic Designer & Creative Professional',
  description:
    'Portfolio of Franciska Angelica, a Graphic Designer, Virtual Assistant, and Founder of DynoBoo based in Pontianak, Indonesia.',
  keywords: ['graphic design', 'portfolio', 'virtual assistant', 'Pontianak', 'Franciska Angelica'],
  authors: [{ name: 'Franciska Angelica' }],
  openGraph: {
    title: 'Franciska Angelica — Graphic Designer & Creative Professional',
    description: 'Portfolio of Franciska Angelica, a Graphic Designer, Virtual Assistant, and Founder of DynoBoo.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Navbar />
        <main>
          <PageTransitionWrapper>{children}</PageTransitionWrapper>
        </main>
        <Footer />
      </body>
    </html>
  );
}
