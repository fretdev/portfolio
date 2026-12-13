import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`:"http://localhost:3000";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Prosper Ibrahim - Software & AI Systems",
    template: "%s | Prosper Ibrahim",
  },
  description:
    "Portfolio of Prosper Ibrahim showcasing scalable software architecture, applied AI systems, and end-to-end solutions built for real-world impact.",
  openGraph: {
    title: "Prosper Ibrahim - Software & AI Systems",
    description:
      "Portfolio of Prosper Ibrahim showcasing scalable software architecture, applied AI systems, and end-to-end solutions built for real-world impact.",
    siteName: "Prosper Ibrahim",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prosper Ibrahim - Software & AI Systems",
    description:
      "Portfolio of Prosper Ibrahim showcasing scalable software architecture, applied AI systems, and end-to-end solutions built for real-world impact.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} dark h-full antialiased`} style={{colorScheme:"dark"}}>
      <body className={`${inter.className} min-h-full`}>
        {children}
      </body>
    </html>
  );
}