import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The Nomads Café | Taste Beyond Borders",
  description: "Central India's First Travel-Themed Café located in Bhilai. Every dish tells a story. Every corner inspires adventure.",
  keywords: ["cafe", "Bhilai", "travel-themed cafe", "restaurant", "Nomads Cafe"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col selection:bg-gold selection:text-charcoal">
        {children}
      </body>
    </html>
  );
}
