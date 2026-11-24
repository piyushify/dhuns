import type { Metadata } from "next";
import localFont from "next/font/local";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const agravePro = localFont({
  src: "./fonts/AgravePro-VariableFont_wght.ttf",
  variable: "--font-agrave-pro",
});

export const metadata: Metadata = {
  title: "Dhuns",
  description: "Musical Instruments for the web",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body
        className={`${agravePro.variable} min-h-full flex flex-col bg-[#fdfbf9] text-[#28282b]`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}