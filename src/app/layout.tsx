import type { Metadata, Viewport } from "next";

import { Inter } from "next/font/google";

import "./globals.css";


const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});



export const metadata: Metadata = {
  title: "Gokulnath R | Frontend Developer (React, Next.js, TypeScript)",
  description:
    "Frontend Developer with 3+ years of experience building responsive web apps with React.js, Next.js, TypeScript and Tailwind CSS. Based in Chennai, India.",
  openGraph: {
    title: "Gokulnath R | Frontend Developer",
    description:
      "React, Next.js and TypeScript developer building production real-estate and business web applications.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0d12",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
    >
      <body className={inter.variable}>{children}</body>
    </html>
  );
}