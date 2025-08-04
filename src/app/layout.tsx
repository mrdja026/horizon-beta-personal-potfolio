import type { Metadata } from "next";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";
// Use relative import so build does not depend on tsconfig paths resolution
import { Providers } from "../components/providers";
import "./globals.css";
// Statically import the canvas background to avoid dynamic-import-in-JSX issues
import { BackgroundParticles } from "../components/BackgroundParticles";

/**
 * NOTE: We intentionally avoid next/font variable class usage to prevent any font family strings
 * (e.g. containing spaces) from being injected into classList.
 */

// Guard against invalid className tokens by coercing arrays/objects to strings.
function safeClass(input: string | string[] | Record<string, boolean> | undefined): string {
  if (!input) return "";
  if (Array.isArray(input)) return input.filter(Boolean).join(" ");
  if (typeof input === "object") {
    return Object.entries(input)
      .filter(([, on]) => !!on)
      .map(([k]) => k)
      .join(" ");
  }
  return String(input);
}

export const metadata: Metadata = {
  metadataBase: new URL("https://mrdjan.net"),
  title: { default: "Mrdjan — Full‑stack to AI tooling", template: "%s — mrdjan.net" },
  description: "Portfolio for mrdjan.net",
};

function Header() {
  // Normalize all className strings to avoid accidental whitespace/newline tokens
  const shell = safeClass(
    cn(
      "backdrop-blur",
      "supports-[backdrop-filter]:bg-white/60",
      "dark:supports-[backdrop-filter]:bg-black/40",
      "bg-white/80 dark:bg-black/60",
      "border border-black/10 dark:border-white/10",
      "shadow-sm rounded-full h-12",
      "flex items-center px-4"
    )
  );
  const nav = safeClass(cn("flex-1", "flex items-center gap-6", "text-sm"));
  const linkBrand = safeClass(cn("font-medium"));
  const link = safeClass(cn("opacity-80", "hover:opacity-100", "transition-opacity"));

  return (
    <header className={safeClass(cn("fixed top-3 inset-x-0 z-40"))}>
      <div className={safeClass(cn("mx-auto max-w-6xl px-4"))}>
        <div className={shell}>
          <nav className={nav}>
            <Link href="/" className={linkBrand}>mrdjan.net</Link>
            <Link href="/about" className={link}>About</Link>
            <Link href="/work" className={link}>Work</Link>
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
      <head />
      {/* Transparent body so fixed background layers are visible from the top */}
      <body className="min-h-screen antialiased bg-transparent text-[var(--foreground)] relative">
        {/* Global animated background on all pages (fixed to viewport) */}
        <div aria-hidden className="page-bg" />
        {/* Canvas particles sit behind content, above gradients */}
        <BackgroundParticles count={96} speed={0.15} />
        {/* Content wrapper above background layers */}
        <div className="relative z-[1]">
          <Providers>
            <Header />
            <main className={safeClass(cn("pt-20"))}>{children}</main>
          </Providers>
        </div>
        {/* Portal root in case components need it later */}
        <div id="portal-root" />
      </body>
    </html>
  );
}
