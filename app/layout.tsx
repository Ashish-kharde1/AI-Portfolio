import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Ashish Kharde | AI Engineer",
  description: "Portfolio of Ashish Kharde, AI Engineer at Tickernaut building LLM agents, MCP servers, RAG systems and LLM evaluation pipelines.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.variable} antialiased selection:bg-blue-500/30 font-sans`}>
        {children}
      </body>
    </html>
  );
}
