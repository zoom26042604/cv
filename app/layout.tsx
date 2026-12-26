import type { Metadata } from "next";
import localFont from "next/font/local";
import Scenery from "@/components/Scenery";
import "./world.css";
import "./globals.css";

const title = localFont({ src: "./fonts/protest-strike.woff2", variable: "--font-title", weight: "400" });
const text = localFont({ src: "./fonts/familjen-grotesk.woff2", variable: "--font-text", weight: "400 700" });

export const metadata: Metadata = {
  metadataBase: new URL("https://cv.nathan-ferre.fr"),
  title: "Nathan FERRE - CV Stage Systèmes, Réseaux & DevOps",
  description: "CV de Nathan FERRE, étudiant en Bachelor 3 Infrastructure & Réseaux à Ynov Campus Toulouse",
  keywords: ["CV", "Resume", "Infrastructure", "Réseaux", "DevOps", "Kubernetes", "Nathan FERRE"],
  authors: [{ name: "Nathan FERRE" }],
  manifest: "/manifest.json",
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
    <html lang="fr" className={`${title.variable} ${text.variable}`} suppressHydrationWarning>
      <head>
        <script src="/saison.js" />
      </head>
      <body>
        <Scenery />
        {children}
      </body>
    </html>
  );
}
