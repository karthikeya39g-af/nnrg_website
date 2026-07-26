import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";

import ChatWidget from "@/components/chatbot";

export const metadata: Metadata = {
  title: "NNRG Data Science Hub",
  description:
    "Nalla Narasimha Reddy Group of Institutions (NNRG) - Data Science Hub",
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
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Poppins:wght@700;800&display=swap"
          rel="stylesheet"
        />
      </head>

      <body className="relative min-h-screen overflow-x-hidden antialiased">
        {/* Navigation */}
        <nav className="glass-card fixed top-0 z-50 w-full border-b border-gray-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-24 items-center justify-between">
              <Link
                href="/"
                className="flex h-full flex-shrink-0 cursor-pointer items-center py-2"
              >
                <img
                  src="/logo.jpeg"
                  alt="NNRG Logo"
                  className="mr-4 h-20 w-auto rounded-md object-contain"
                />

                <span className="ml-2 hidden text-xl font-bold tracking-tight text-brand-blue sm:block">
                  Data Science
                </span>
              </Link>

              <div className="hidden space-x-8 md:flex">
                <Link
                  href="/about"
                  className="font-medium text-gray-700 hover:text-brand-purple"
                >
                  About
                </Link>

                <Link
                  href="/curriculum"
                  className="font-medium text-gray-700 hover:text-brand-purple"
                >
                  Curriculum
                </Link>

                <Link
                  href="/facilities"
                  className="font-medium text-gray-700 hover:text-brand-purple"
                >
                  Facilities
                </Link>

                <Link
                  href="/#contact"
                  className="font-medium text-gray-700 hover:text-brand-purple"
                >
                  Contact
                </Link>
              </div>
            </div>
          </div>
        </nav>

        <main className="pt-24">{children}</main>

        {/* Global AI Chat Widget */}
        <ChatWidget />
      </body>
    </html>
  );
}