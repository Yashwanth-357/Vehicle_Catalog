import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Veloce Catalog | High Performance Vehicles",
  description: "Experience the pinnacle of automotive engineering with Veloce Catalog.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.className} min-h-screen bg-background text-foreground antialiased`}>
        <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-black/50 backdrop-blur-xl">
          <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
            <Link href="/" className="group flex items-center space-x-2">
              <span className="text-2xl font-black tracking-tighter uppercase italic text-accent">Veloce</span>
              <span className="hidden text-sm font-medium tracking-widest uppercase opacity-50 sm:block">Catalog</span>
            </Link>
            <div className="flex space-x-8 text-sm font-bold uppercase tracking-widest text-white/50">
              <Link href="/" className="hover:text-accent transition-colors">Collection</Link>
              <span className="cursor-not-allowed">About</span>
              <span className="cursor-not-allowed">Contact</span>
            </div>
          </nav>
        </header>

        <main className="pt-20">
          {children}
        </main>

        <footer className="mt-20 border-t border-white/5 bg-black/30 py-12 text-center text-sm text-white/30">
          <p>© 2026 Veloce High Performance Catalog. Built for Practical 13.</p>
        </footer>
      </body>
    </html>
  );
}

