import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FITNESS+ | Premium Training Programs",
  description:
    "Transform your body with premium strength, fat loss, cardio, yoga, bodybuilding, and CrossFit programs from FITNESS+.",
  keywords: [
    "fitness",
    "gym",
    "personal training",
    "strength training",
    "fat loss",
    "BMI calculator",
  ],
  openGraph: {
    title: "FITNESS+ | Premium Training Programs",
    description:
      "Professional training programs designed to build strength, burn fat, and improve your lifestyle.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} scroll-smooth`}>
      <body>{children}</body>
    </html>
  );
}
