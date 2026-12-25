import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Rishab Gupta — Software Developer",
  description:
    "Software developer focused on game interaction systems, C++ and Java backends, and full-stack web applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="bg-[var(--bg)] text-[var(--text-primary)] font-sans antialiased selection:bg-[var(--accent)]/20 selection:text-[var(--text-primary)]">
        {children}
      </body>
    </html>
  );
}
