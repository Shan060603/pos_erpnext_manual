import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mart POS Manual",
  description: "In-app training manual for Mart POS staff.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
