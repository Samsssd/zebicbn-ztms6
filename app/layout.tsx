import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const geistSans = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zebicbn — La fin du papier pour les flottes de transport",
  description:
    "Zebicbn digitalise la gestion documentaire de votre flotte : alertes d'échéances, consommations de gazole, entretiens, photos de documents et synchronisation en temps réel entre l'app PWA et le panel admin.",
  keywords: [
    "gestion flotte transport",
    "digitalisation documents transport",
    "suivi consommations gazole",
    "entretien flotte",
    "alertes échéances",
    "SaaS transport",
  ],
  openGraph: {
    title: "Zebicbn — La fin du papier pour les flottes de transport",
    description:
      "Digitalisez vos documents, suivez vos consommations et entretiens, communiquez en temps réel entre le terrain et l'administration.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background antialiased">
        <Header />
        <main className="pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
