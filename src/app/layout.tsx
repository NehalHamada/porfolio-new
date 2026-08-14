import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nehal Hamada Abdelhady | Frontend Developer",
  description:
    "Frontend developer portfolio for Nehal Hamada Abdelhady, focused on React, Next.js, Tailwind CSS, and responsive web interfaces.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#f8f4ee] font-sans text-[#22302f] selection:bg-[#c8d8ce] selection:text-[#182321]">
        {children}
      </body>
    </html>
  );
}
