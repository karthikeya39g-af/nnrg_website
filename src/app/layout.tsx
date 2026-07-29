import "./globals.css";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ChatWidget from "@/components/chatbot";

export const metadata: Metadata = {
  title: "NNRG Campus Navigator",
  description:
    "Nalla Narasimha Reddy Group of Institutions (NNRG) — Your complete campus guide for Engineering, Pharmacy & Management.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>

      <body className="relative min-h-screen overflow-x-hidden antialiased">
        {/* Navigation */}
        <Navbar />

        <main className="pt-[89px]">{children}</main>

        {/* Global AI Chat Widget */}
        <ChatWidget />
      </body>
    </html>
  );
}