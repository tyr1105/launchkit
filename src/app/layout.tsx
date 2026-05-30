import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LaunchKit - Ship your SaaS in days, not months",
  description: "The production-ready Next.js SaaS boilerplate with auth, payments, database, and beautiful UI. Start building your product, not infrastructure.",
  keywords: ["Next.js", "SaaS", "boilerplate", "starter kit", "TypeScript", "Tailwind CSS"],
  openGraph: {
    title: "LaunchKit - Ship your SaaS in days, not months",
    description: "The production-ready Next.js SaaS boilerplate with auth, payments, database, and beautiful UI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className + " antialiased bg-white dark:bg-gray-950 text-gray-900 dark:text-white"}>
        {children}
      </body>
    </html>
  );
}
