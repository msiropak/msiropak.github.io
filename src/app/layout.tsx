import type { Metadata } from "next";
import "@fontsource/source-serif-4/latin-400.css";
import "@fontsource/source-serif-4/latin-500.css";
import "@fontsource/source-serif-4/latin-600.css";
import "@fontsource/public-sans/latin-400.css";
import "@fontsource/public-sans/latin-500.css";
import "@fontsource/public-sans/latin-600.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://msiropak.github.io"),
  title: "Md. Saidul Islam Ropak | Chemistry, Analytical R&D & AI/ML Portfolio",
  description:
    "Executive in Analytical R&D at The ACME Laboratories Ltd., MS in Chemistry from MBSTU, published materials & adsorption researcher, and scientific AI/ML builder.",
  openGraph: {
    title: "Md. Saidul Islam Ropak | Chemistry, Analytical R&D & AI/ML Portfolio",
    description:
      "Executive in Analytical R&D at The ACME Laboratories Ltd., MS in Chemistry from MBSTU, published materials & adsorption researcher, and scientific AI/ML builder.",
    url: "https://msiropak.github.io",
    siteName: "Md. Saidul Islam Ropak",
    type: "website",
    images: [
      {
        url: "/images/og-preview.png",
        width: 1200,
        height: 630,
        alt: "Md. Saidul Islam Ropak — Academic & Analytical R&D Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Md. Saidul Islam Ropak | Chemistry, Analytical R&D & AI/ML Portfolio",
    description:
      "Executive in Analytical R&D at The ACME Laboratories Ltd., MS in Chemistry from MBSTU, published materials & adsorption researcher, and scientific AI/ML builder.",
    images: ["/images/og-preview.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
