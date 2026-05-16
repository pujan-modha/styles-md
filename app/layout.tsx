import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const interHeading = Inter({ subsets: ["latin"], variable: "--font-heading" });

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "styles-md - Markdown styles for shadcn projects",
  description:
    "Build GitHub Flavored Markdown styles, preview every Markdown element, and install the renderer with a shadcn registry command.",
  keywords: [
    "Markdown styles",
    "GitHub Flavored Markdown",
    "shadcn registry",
    "Markdown renderer",
    "React Markdown",
    "Shiki code highlighting",
  ],
  openGraph: {
    title: "styles-md",
    description:
      "Design and install a scoped GitHub Flavored Markdown renderer for React projects.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "styles-md",
    description:
      "Design and install a scoped GitHub Flavored Markdown renderer for React projects.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
        inter.variable,
        interHeading.variable,
      )}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
