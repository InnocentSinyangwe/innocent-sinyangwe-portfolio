
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Innocent Sinyangwe | Personal Portfolio",
  description:
    "The personal portfolio of Innocent Sinyangwe, showcasing software development, technology skills and digital projects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
