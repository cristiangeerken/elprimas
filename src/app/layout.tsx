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
  title: "El Prisma | Agencia de Marketing Digital",
  description:
    "Agencia de marketing digital en Segovia. Gestión de redes sociales, creación de videos con IA, diseño web y videos educativos.",
  icons: {
    icon: "https://res.cloudinary.com/dtw9ukfpk/image/upload/v1781286582/El_prisma_i8t7gf.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
