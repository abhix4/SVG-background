import type { Metadata } from "next";
import { Geist, Geist_Mono, Sofia_Sans } from "next/font/google";
import "./globals.css";

const sofia_sans = Sofia_Sans({
  variable: "--font-sofia-sans",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "SVGs",
  description: "List of beautiful svgs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${sofia_sans.className} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
