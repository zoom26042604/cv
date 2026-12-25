import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "flag-icons/css/flag-icons.min.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cv.nathan-ferre.fr"),
  title: "Nathan FERRE - CV Stage Systèmes, Réseaux & DevOps",
  description: "CV de Nathan FERRE, étudiant en Bachelor 3 Infrastructure & Réseaux à Ynov Campus Toulouse",
  keywords: ["CV", "Resume", "Infrastructure", "Réseaux", "DevOps", "Kubernetes", "Nathan FERRE"],
  authors: [{ name: "Nathan FERRE" }],
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    title: "Nathan FERRE - CV Stage Systèmes, Réseaux & DevOps",
    description: "CV de Nathan FERRE, étudiant en Bachelor 3 Infrastructure & Réseaux à Ynov Campus Toulouse",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning className="dark">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
