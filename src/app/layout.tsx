import type { Metadata } from "next";
import { Prompt, Sarabun } from "next/font/google";
import "./globals.css";

const prompt = Prompt({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-prompt",
  display: "swap",
});

const sarabun = Sarabun({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sarabun",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "โรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร) | เว็บไซต์ทางการ & PONGRAD DIGITAL HUB",
  description:
    "เว็บไซต์ทางการและศูนย์รวมระบบสารสนเทศดิจิทัล โรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร) สพป.จันทบุรี เขต 1 • ปณิธานสูงสุด: สร้างคนดีเหนือสิ่งอื่นใด",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={`${prompt.variable} ${sarabun.variable} scroll-smooth`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
