import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Home View | Bespoke Interiors, Wallpapers & Architectural Finishes — Karachi",
  description:
    "Premier interior design studio in Karachi specializing in full home interiors, imported Korean & China wallpapers, custom wide-format wall murals, fiber shades, window blinds, and kids room soft flooring.",
  keywords: [
    "Home View Karachi",
    "Interior Design Karachi",
    "Korean Wallpapers Karachi",
    "China Wallpapers Custom Murals",
    "Window Blinds Fiber Shades Karachi",
    "Kids Room Soft Flooring",
    "DHA Clifton Interior Designer",
  ],
  openGraph: {
    title: "Home View — Bespoke Interiors, Wallpapers & Architectural Finishes",
    description:
      "Karachi's premier interior studio at Shop R, 209, Sector 5-L. Book a free site measurement & sample catalog visit.",
    type: "website",
    locale: "en_PK",
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('hv-theme');var d=t==='dark';document.documentElement.classList.toggle('dark',d);document.documentElement.setAttribute('data-theme',d?'dark':'light');if(sessionStorage.getItem('hv_preloaded')==='1'){document.documentElement.setAttribute('data-preloaded','1');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${jakarta.variable} scroll-smooth antialiased`}
    >
      <head>
        <link
          rel="preconnect"
          href="https://images.unsplash.com"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-[#F7F4EF] text-[#1F1A17] dark:bg-[#1C1613] dark:text-[#F7F4EF] selection:bg-[#C29B61]/25 selection:text-[#1C1613] dark:selection:text-[#F7F4EF]">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
