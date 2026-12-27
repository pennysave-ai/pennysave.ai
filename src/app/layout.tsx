import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

// Defaults for every page; the landing page sets its own, in the visitor's
// language, and other pages may override the title.
export const metadata: Metadata = {
  metadataBase: new URL("https://pennysave.ai"),
  title: "PennySave: the budget app that logs Apple Pay for you",
  description:
    "Apple Pay payments land in your budget on their own, with no bank login. Share budgets with your partner and see what’s left. Free to start on iPhone.",
  other: {
    "p:domain_verify": "c250db12fc0908e19c54b7465dc4de2a",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning className="antialiased">
        <Analytics />
        {children}
      </body>
    </html>
  );
}
