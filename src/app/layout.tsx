
import type { Metadata, Viewport } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://thelanguagefoundation.com"),
  title: {
    default: "The Language Landscapes | Language, Culture & Connection",
    template: "%s | The Language Landscapes",
  },
  description:
    "Discover languages, explore cultures and find your voice with The Language Landscapes. Explore French courses, TEF, TCF, DELF preparation and multilingual learning.",
  applicationName: "The Language Landscapes",
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  keywords: [
    "The Language Landscapes",
    "French language courses",
    "TEF preparation",
    "TCF preparation",
    "DELF courses",
    "Language learning",
    "French classes",
    "Multilingual education",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "The Language Landscapes",
    title: "The Language Landscapes",
    description:
      "A world of language, culture and expression. Step in curious. Step out multilingual.",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Language Landscapes",
    description:
      "Discover languages. Explore cultures. Find your voice.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#F8F5EF",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${manrope.variable}`}
    >
      <body className="min-h-dvh bg-[#F8F5EF] font-body text-sm font-normal text-[#292624] antialiased sm:text-base">
        <Suspense fallback={null}>
          <Navbar />
        </Suspense>
        {children}
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </body>
    </html>
  );
}
