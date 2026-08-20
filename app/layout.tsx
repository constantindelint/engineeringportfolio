import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Constantin de Lint - Mechanical Engineering Portfolio",
  description: "Engineering portfolio of Constantin de Lint.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
