import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Publications - Raamed (by Raaonline)",
  description:
    "Explore peer-reviewed medical research papers, clinical reviews, case studies, and academic journals authored by Raamed faculty and medical educators.",
  keywords: ["Raamed", "Raaonline", "Medical Publications", "Research", "Journals"],
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-[#18191f]">
        {children}
      </body>
    </html>
  );
}
