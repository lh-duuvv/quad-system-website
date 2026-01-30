import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Quad - The Solar Roof That Pays for Itself",
  description:
    "Replace your roof and start saving on energy bills immediately. Solar roofing at the cost of traditional roofing plus solar.",
  keywords: "solar roof, solar roofing, integrated solar roof, solar shingles, roof replacement with solar",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
