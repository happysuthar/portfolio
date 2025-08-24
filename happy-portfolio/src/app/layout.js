import './globals.css';

import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Happy Suthar | Fullstack Developer',
  description: 'Professional portfolio',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full flex flex-col">
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
