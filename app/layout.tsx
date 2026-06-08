import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VibeTrip",
  description: "A personalized holiday package planner for flights and hotels."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
