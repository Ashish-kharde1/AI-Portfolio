import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const title = "Ashish Kharde | AI Engineer";
const description = "Portfolio of Ashish Kharde, AI Engineer at Tickernaut building LLM agents, MCP servers, RAG systems and LLM evaluation pipelines.";
const ogImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "Ashish Kharde, AI Engineer: LLM Agents, MCP Servers, RAG, AI Systems",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://ashish-kharde.vercel.app"),
  title,
  description,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Ashish Kharde Portfolio",
    locale: "en_US",
    title,
    description,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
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
