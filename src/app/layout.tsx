import type { Metadata } from "next";
import { Poppins, Playfair_Display } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CursorGlow from "@/components/CursorGlow";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Victor Public Sr. Sec. School | Panipat",
  description:
    "Victor Public Sr. Sec. School, Panipat — a premier CBSE institution empowering students with knowledge, discipline, innovation, and values since 2001.",
  keywords: [
    "Victor Public Sr. Sec. School",
    "best school in Panipat",
    "CBSE school Panipat",
    "school admission Panipat",
  ],
  openGraph: {
    title: "Victor Public Sr. Sec. School",
    description:
      "Empowering students with knowledge, discipline, innovation & values. Admissions open for session 2026-27.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} ${playfair.variable} antialiased`}>
        <SmoothScroll>
          <CursorGlow />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
