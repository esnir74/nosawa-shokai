import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "株式会社野佐和商会 | 吹田市・豊中市で防水工事・塗装工事なら",
  description:
    "株式会社野佐和商会は大阪府吹田市の防水工事・塗装工事会社です。吹田市や近隣の豊中市を中心に、関西圏の防水工事・塗装工事・雨漏り補修を承っています。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full">
      <body className="min-h-full flex flex-col font-sans text-ink bg-base antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
