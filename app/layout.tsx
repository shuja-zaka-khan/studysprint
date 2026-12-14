import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible, Literata } from "next/font/google";
import "./globals.css";

// Literata: a serif made for long reading, used for card text and headings.
const literata = Literata({
  variable: "--font-literata",
  subsets: ["latin"],
});

// Atkinson Hyperlegible: designed for low-vision legibility, used for the interface.
const atkinson = Atkinson_Hyperlegible({
  variable: "--font-atkinson",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "StudySprint",
  description: "Flashcards sorted by how well you know them",
};

export const viewport: Viewport = {
  themeColor: "#FAF7F0",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${literata.variable} ${atkinson.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
