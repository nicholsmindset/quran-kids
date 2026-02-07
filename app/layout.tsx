import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'My Ibadah Checklist - Fun Islamic Habit Tracker for Kids',
  description:
    'Help your children build daily Islamic habits with our colorful, gamified ibadah tracker. Track salah, Quran, duas, and good deeds with rewards and streaks!',
  keywords:
    'islamic app for kids, muslim kids app, salah tracker children, quran tracker kids, ibadah checklist, islamic habit tracker, muslim children app',
  openGraph: {
    title: 'My Ibadah Checklist for Kids',
    description:
      'Make daily ibadah fun! Track prayers, Quran, duas & good deeds with stars, badges & streaks.',
    type: 'website',
  },
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'My Ibadah Checklist',
  },
};

export const viewport: Viewport = {
  themeColor: '#6C5CE7',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
      </head>
      <body className="font-body bg-background text-text-primary">
        <main className="max-w-lg mx-auto min-h-screen relative">
          {children}
        </main>
      </body>
    </html>
  );
}
