import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CASE NO. 001 — THE HEART THEFT',
  description: 'Classified Birthday Investigation for Sukku',
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#090606',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-noir-950 text-parchment-200 antialiased selection:bg-burgundy-700 selection:text-parchment-100">
        {children}
      </body>
    </html>
  );
}

