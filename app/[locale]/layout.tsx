import type { Metadata, Viewport } from "next";
import { Inter, Onest, Manrope,Roboto, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";

import { routing } from "@/i18n/routing";
import { cn } from "@/shared/lib/utils";
import { TransitionsGate } from "@/shared/ui/transitions-gate";

import { Providers } from "./providers";
import "../globals.css";

export const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
  display: "swap",
});

// const spaceGrotesk = Space_Grotesk({
//   subsets: ["latin"],
//   variable: "--font-space-grotesk",
//   display: "swap",
// });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "iDevise",
  description: "Apple technology store",
};

type RootLayoutProps = Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>;

export default async function RootLayout({
  children,
  params,
}: RootLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={cn(
        "h-full",
        "antialiased",
        manrope.variable,
      )}
    >
      <body className="h-full">
        <TransitionsGate />
        <Providers>
          <div className="flex min-h-full flex-col overflow-hidden">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
