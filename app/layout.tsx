import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

const description =
  "Aakash Vashishtha is a Software Engineer at American Airlines. He works on Java/Spring microservices, Angular and React frontends, event-driven pipelines, cloud infrastructure, and applied LLMs.";

export const metadata: Metadata = {
  metadataBase: new URL("https://aakashvashishtha.com"),
  title: "Aakash Vashishtha · Software Engineer",
  description,
  authors: [{ name: "Aakash Vashishtha" }],
  icons: { icon: "/favicon.ico" },
  openGraph: {
    title: "Aakash Vashishtha · Software Engineer",
    description,
    url: "https://aakashvashishtha.com",
    siteName: "Aakash Vashishtha",
    images: ["/profile.jpg"],
    type: "profile",
  },
  twitter: { card: "summary", title: "Aakash Vashishtha · Software Engineer", description },
};

export const viewport: Viewport = {
  themeColor: "#07080a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
