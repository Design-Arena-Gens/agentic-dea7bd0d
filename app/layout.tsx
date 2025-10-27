import type { Metadata } from "next";
import "./globals.css";
import { Inter, Playfair_Display } from "next/font/google";
import clsx from "clsx";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: "Fiamma | Wood-Fired Pizza & Craft Kitchen",
  description:
    "Experience artisan wood-fired pizzas, seasonal antipasti, and crafted cocktails at Fiamma. Reserve a table or order online for pick-up tonight.",
  icons: {
    icon: "/logo.svg"
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={clsx(inter.variable, playfair.variable)}>
      <body>{children}</body>
    </html>
  );
}
