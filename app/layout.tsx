import type { Metadata } from "next";
import "./globals.css";
import { JetBrains_Mono } from "next/font/google";

export const metadata: Metadata = {
  title: "FX Checker",
  description: "Foreign exchange checker application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning> {children}</body>
    </html>
  );
}
