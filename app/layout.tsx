import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shaurya-prajapati-six.vercel.app"),
  title: "Shaurya Prajapati — AI Product Builder & Product Designer",
  description:
    "AI Product Builder & Product Designer blending creative direction, problem solving, AI-assisted development, digital marketing, and product analysis.",
  keywords: [
    "Shaurya Prajapati",
    "AI Product Builder",
    "Product Designer",
    "AI Workflows",
    "Creative Strategy",
    "Product Analysis",
    "Portfolio",
  ],
  openGraph: {
    title: "Shaurya Prajapati — AI Product Builder & Product Designer",
    description:
      "AI Product Builder & Product Designer blending creative direction, problem solving, AI-assisted development, digital marketing, and product analysis.",
    url: "https://shaurya-prajapati-six.vercel.app",
    siteName: "Shaurya Prajapati",
    type: "website",
  },
  verification: {
    google: "ZtlK9PwkIESH9DOjAUnxkf9SFBNV32R2zu3siJrTCGo",
  },
};

const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem("portfolio-theme");
    var theme = (stored === "light" || stored === "dark") ? stored : "light";
    document.documentElement.classList.remove("dark", "light");
    document.documentElement.classList.add(theme);
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} light`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-obsidian font-sans text-ink-primary antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
