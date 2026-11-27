import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Notice } from "@/components/Notice";
import "./globals.css";

export const metadata: Metadata = {
  title: "Clínica Patas & Cia",
  description: "Cadastro de tutores e animais",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <header className="header">
          <Link href="/tutores" className="brand">
            🐾 Patas &amp; Cia
          </Link>
          <nav aria-label="Principal">
            <Link href="/tutores">Tutores</Link>
            <Link href="/tutores/novo">Novo tutor</Link>
          </nav>
        </header>
        <main className="container">
          <Suspense>
            <Notice />
          </Suspense>
          {children}
        </main>
      </body>
    </html>
  );
}
