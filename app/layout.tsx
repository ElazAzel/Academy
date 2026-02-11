import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AI Academy Platform',
  description: 'LMS platform scaffold for Vercel deployment'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
