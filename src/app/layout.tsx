import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Retro Game Base",
  description:
    "Колекція класичних ігор, відтворених у браузері — від 1970-х до сьогодні",
};

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur-md">
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="/" className="text-xl font-bold font-mono text-accent-blue">
          RGB
        </a>
        <ul className="flex gap-6 text-sm text-text-muted">
          <li>
            <a href="/games" className="hover:text-text transition-colors">
              Games
            </a>
          </li>
          <li>
            <a href="/blog" className="hover:text-text transition-colors">
              Blog
            </a>
          </li>
          <li>
            <a href="/about" className="hover:text-text transition-colors">
              About
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border py-8 mt-auto">
      <div className="max-w-6xl mx-auto px-6 text-center text-sm text-text-muted">
        © {new Date().getFullYear()} Retro Game Base. Built with Next.js &
        Canvas API.
      </div>
    </footer>
  );
}

export default function RootLayout({
    children,
  }: {
    children: React.ReactNode;
}) {
  return (
    <html lang="uk">
    <body className="min-h-screen flex flex-col">
    <Header />
    {children}
    <Footer />
    </body>
    </html>
  );
}