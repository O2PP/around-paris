import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "arOund - Événements autour de toi",
  description: "Découvre les événements Facebook publics autour de toi en région parisienne",
  manifest: "/manifest.json",
  themeColor: "#6366f1",
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "arOund",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
      </head>
      <body className="antialiased bg-dark text-white">
        {children}
      </body>
    </html>
  );
}
