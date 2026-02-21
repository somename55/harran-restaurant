import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Harran Pizza & Grill | Turkse Kebab & Shoarma Rotterdam",
  description: "Welkom bij Harran Pizza & Grill — authentieke Turkse kebab, shoarma, pizza en grillgerechten in Rotterdam. Verse ingrediënten, traditionele recepten. Benthuizerstraat 38B.",
  keywords: ["kebab", "shoarma", "Turks", "Rotterdam", "pizza", "grill", "restaurant", "Harran"],
  openGraph: {
    title: "Harran Pizza & Grill Rotterdam",
    description: "Authentieke Turkse kebab, shoarma & grillgerechten",
    url: "https://harran-rotterdam.netlify.app",
    siteName: "Harran Pizza & Grill",
    locale: "nl_NL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" suppressHydrationWarning>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
