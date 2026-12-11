import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sacola",
  robots: { index: false, follow: true },
};

export default function SacolaLayout({ children }: LayoutProps<"/sacola">) {
  return children;
}
