import type { Metadata, Viewport } from "next";
import { Newsreader, Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const ibmMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-ibm-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "temper. (Beta) — CBSE & Delhi DoE Study Almanac",
    template: "%s · temper.",
  },
  description:
    "Public Beta: track your CBSE & Delhi DoE Class 9–12 syllabus honestly, practice sample papers, store your study PDFs, and search notes with grounded N-gram citations.",
};

export const viewport: Viewport = {
  themeColor: "#131210",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${jakarta.variable} ${ibmMono.variable}`}
    >
      <body className="min-h-screen antialiased selection:bg-[#c96a4b]/30 selection:text-[#f0eae0]">
        {children}
      </body>
    </html>
  );
}
