import type { Metadata } from "next";
import "gridstack/dist/gridstack.min.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Durable Stream Charts",
  description: "Realtime dashboard shell powered by Tremor and GridStack."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
