import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--rw-font-heading",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--rw-font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rockword Tribe Anonymous",
  description: "Feedback intake and admin dashboard for Rockword / Tribe Anonymous.",
  icons: {
    icon: '/rockword-favicon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${montserrat.variable} ${inter.variable} bg-rw-cloud text-rw-ink antialiased`}>
        {children}
      </body>
    </html>
  );
}
