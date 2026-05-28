import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Feech Comercio",
  description: "Painel administrativo da Feech Comercio.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
