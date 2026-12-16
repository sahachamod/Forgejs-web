import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ForgeJS — Full-Stack Framework for Node.js",
  description:
    "An opinionated full-stack TypeScript framework that scaffolds production-ready apps with Fastify, React, Tailwind CSS, authentication, 116 UI components, and 103 interactive 3D components.",
  keywords: [
    "ForgeJS",
    "Node.js framework",
    "full-stack",
    "Fastify",
    "React",
    "Tailwind CSS",
    "Three.js",
    "TypeScript",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
