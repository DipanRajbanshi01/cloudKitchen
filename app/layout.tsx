import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { OrderProvider } from "@/context/OrderContext";
import { config } from "@/data/config";

const display = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${config.brandName} — ${config.tagline}`,
  description: `${config.cuisine}. Order on WhatsApp, Viber, Foodmandu or Pathao Food.`,
  openGraph: {
    title: config.brandName,
    description: config.tagline,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f4b400",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="bg-cream text-charcoal">
        <OrderProvider>{children}</OrderProvider>
      </body>
    </html>
  );
}
