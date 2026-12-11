import type { Metadata } from "next";
import { Big_Shoulders } from "next/font/google";
import Link from "next/link";
import { CartLink } from "@/components/cart/CartLink";
import { SkipLink } from "@/components/ui/SkipLink";
import { BRAND } from "@/lib/brand";
import "./globals.css";

const display = Big_Shoulders({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-display-raw",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: BRAND.name, template: `%s · ${BRAND.name}` },
  description: BRAND.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={display.variable}>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <SkipLink />
        <header className="border-line bg-surface border-b">
          <div className="mx-auto flex max-w-6xl items-center justify-between p-4 sm:px-6">
            <Link
              href="/"
              className="font-display text-ink text-xl font-extrabold tracking-wide uppercase"
            >
              {BRAND.name}
            </Link>
            <CartLink />
          </div>
        </header>
        <main
          id="main-content"
          className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6"
        >
          {children}
        </main>
        <footer className="border-line text-ink-faint border-t px-4 py-6 text-center text-xs sm:px-6">
          {BRAND.name} é uma marca fictícia — case técnico de front-end, não uma
          loja real.
        </footer>
      </body>
    </html>
  );
}
