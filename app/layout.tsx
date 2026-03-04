import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zakat.solutions",
  description: "Modern giving. Timeless faith.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}