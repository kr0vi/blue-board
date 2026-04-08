import type { Metadata } from "next";
import {  Inter } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight:["100","200","300","400","500","600","700","800","900"]
});


export const metadata: Metadata = {
  title: "Blue Board -  Digital Whiteboard",
  description:
    "Blue Board is a digital whiteboard for thinking, sketching, and building ideas visually",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body
          className={`${inter.className} antialiased bg-[#1c1c1c] text-white`}
        >
          <Navbar></Navbar>
          {children}
          <Footer></Footer>
        </body>
      </html>
    </ClerkProvider>
  );
}
