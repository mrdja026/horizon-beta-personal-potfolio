import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://mrdjan.net"),
  title: { default: "Mrdjan — Full‑stack to AI tooling", template: "%s — mrdjan.net" },
  description: "Portfolio for mrdjan.net",
};

function Header() {
  return (
    <header className="fixed top-3 inset-x-0 z-40">
      <div className="mx-auto max-w-6xl px-4">
        <div className="backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-black/40 bg-white/80 dark:bg-black/60 border border-black/10 dark:border-white/10 shadow-sm rounded-full h-12 flex items-center px-4">
          <nav className="flex-1 flex items-center gap-6 text-sm">
            <Link href="/" className="font-medium">
              mrdjan.net
            </Link>
            <Link href="/about" className="opacity-80 hover:opacity-100 transition-opacity">
              About
            </Link>
            <Link href="/work" className="opacity-80 hover:opacity-100 transition-opacity">
              Work
            </Link>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn("min-h-screen bg-white text-black dark:bg-black dark:text-white antialiased")}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Header />
          <main className="pt-20">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
