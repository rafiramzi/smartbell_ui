import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Header from "./components/Header";
import "./globals.css";
import Sidebar from "./components/Sidebar";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SmartBell – Dashboard",
  description: "School bell scheduling system",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geist.className} bg-gray-50 min-h-screen`}>
        <Sidebar />
        <div className="ml-[120px]">
          <Header />
        </div>
        {children}
      </body>
    </html>
  );
}