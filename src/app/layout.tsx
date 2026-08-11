import type { Metadata, Viewport } from "next";
import { Nunito_Sans } from "next/font/google";
import "./globals.css";

// Friendly, rounded, high x-height — legible on a phone in bright sunlight.
const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-nunito-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kdroid — your personal farming agent",
  description:
    "Kdroid is an autonomous crop-scouting robot. This dashboard shows your farm's crop health at a glance.",
};

export const viewport: Viewport = {
  themeColor: "#3f7a4e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="kdroid" className={nunitoSans.variable}>
      <body className="min-h-dvh bg-base-100 text-base-content antialiased">
        {children}
      </body>
    </html>
  );
}
