import type { Metadata } from "next";
import "./globals.css";
import Header from "@/app/components/Header";

export const metadata: Metadata = { title: "Todo App" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen text-white bg-[#1A1A1A]">
        <Header />
        <div className="mx-auto w-full h-full">{children}</div>
      </body>
    </html>
  );
}