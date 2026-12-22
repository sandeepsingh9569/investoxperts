import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "InvestoXpert | India's Trusted Real Estate Advisory Platform",
  description:
    "Data-backed residential, commercial, and plotted real estate advisory across Noida, Gurugram, Mumbai, Bengaluru, and major Indian growth corridors.",
  keywords: [
    "InvestoXpert",
    "Real Estate Advisory India",
    "Noida Luxury Apartments",
    "Gurugram Commercial Property",
    "NRI Property Services",
    "RERA Verified Projects",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakartaSans.variable}`}>
      <body className="min-h-screen overflow-x-hidden bg-surface text-navy-900">
        {children}
      </body>
    </html>
  );
}
