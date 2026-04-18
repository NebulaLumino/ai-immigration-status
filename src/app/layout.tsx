import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Immigration Status",
  description: "AI-powered Immigration Status",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}