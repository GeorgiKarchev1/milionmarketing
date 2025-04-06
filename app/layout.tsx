import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientProviders from "./components/ClientProviders";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geistimage.png-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: 'QuickReadme',
  description: 'AI-powered README generator',
  icons: [
    {
      rel: 'icon',
      url: '/browser-logo.png',
    },
    {
      rel: 'apple-touch-icon',
      url: '/browser-logo.png',
    }
  ]
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full bg-gray-900 text-white">
      <head>
        <link rel="icon" type="image/png" href="/browser-logo.png" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased h-full bg-gradient-to-b from-blue-900 to-gray-900`}
      >
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
