import type { Metadata } from "next";
import { Doto, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { PageLoader } from "@/components/PageLoader";
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const doto = Doto({
  variable: "--font-doto",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://anshikasengar.vercel.app"
  ),
  title: "Anshika Sengar",
  description:
    "Full stack developer building clean, modern websites and apps with a focus on design, functionality, and attention to detail.",
  icons: {
    icon: [
      { url: "/icon.png?v=tabby", type: "image/png", sizes: "512x512" },
      { url: "/favicon-32x32.png?v=tabby", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png?v=tabby", type: "image/png", sizes: "16x16" },
    ],
    apple: { url: "/apple-icon.png?v=tabby", type: "image/png", sizes: "180x180" },
  },
  manifest: "/site.webmanifest?v=tabby",
  openGraph: {
    title: "Anshika Sengar",
    description:
      "Full stack developer building clean, modern websites and apps.",
    siteName: "Anshika Sengar",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anshika Sengar",
    description:
      "Full stack developer building clean, modern websites and apps.",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${doto.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col dark:bg-black dark:text-zinc-50 transition-colors duration-300">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <PageLoader />
          {children}
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
