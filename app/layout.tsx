import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: "Hades MMA | Nagpur's No.1 MMA Promotion",
  description: "Hades MMA - Nagpur's premier Mixed Martial Arts academy. Train with elite coaches, compete at the highest level.",
  keywords: 'MMA, Nagpur, Mixed Martial Arts, Boxing, Kickboxing, Wrestling, Hades MMA',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
