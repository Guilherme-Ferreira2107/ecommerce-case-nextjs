import type { Metadata } from "next";
import Link from "next/link";
import { SkipLink } from "@/components/ui/SkipLink";
import { BRAND } from "@/lib/brand";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: BRAND.name, template: `%s · ${BRAND.name}` },
  description: BRAND.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <SkipLink />
        <header className="border-line bg-surface border-b">
          <div className="mx-auto flex max-w-6xl items-center justify-between p-4 sm:px-6">
            <Link
              href="/"
              className="text-ink text-lg font-bold tracking-tight"
            >
              {BRAND.name}
            </Link>
          </div>
        </header>
        <main
          id="main-content"
          className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6"
        >
          {children}
        </main>
      </body>
    </html>
  );
}
