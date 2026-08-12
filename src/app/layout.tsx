import type { Metadata } from "next";
import { Poppins, Lato, Mulish } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
  weight: ["400", "700"],
});

import { fetchStrapi } from "@/lib/strapi";

export async function generateMetadata(): Promise<Metadata> {
  const config = await fetchStrapi('/siteconfig').catch(() => null);
  return {
    title: config?.globalMetaTitle || "Bike Tour Pro",
    description: config?.globalMetaDescription || "Improve bookings & simplify operations with all-in-one bike tours road trip planner & tour booking software.",
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${lato.variable} ${mulish.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
