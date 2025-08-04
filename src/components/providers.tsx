"use client";

import { ThemeProvider } from "next-themes";
import React from "react";

/**
 * Hardening against corrupted theme values in localStorage.
 * Some extensions or previous builds might have written values like "dark mode",
 * which causes DOMTokenList.add to throw. We sanitize and, if needed, clear the
 * bad value before next-themes runs.
 */
const THEME_KEY = "theme";
const ALLOWED = new Set(["light", "dark", "system"]);

function sanitizeStoredTheme() {
  try {
    if (typeof window === "undefined") return;
    const raw = window.localStorage.getItem(THEME_KEY);
    if (!raw) return;

    // Trim and take first token to avoid whitespace tokens.
    const token = raw.trim().split(/\s+/)[0];

    // If token isn't allowed, clear it so next-themes falls back to default/system.
    if (!ALLOWED.has(token)) {
      window.localStorage.removeItem(THEME_KEY);
    } else if (token !== raw) {
      // Normalize stored value if it had extra spaces.
      window.localStorage.setItem(THEME_KEY, token);
    }
  } catch {
    // Ignore storage access errors (Safari private mode, etc.)
  }
}

/**
 * Providers wraps app-level context. It configures next-themes to toggle
 * "light"/"dark" classes on <html> so Tailwind's dark: variants apply site-wide.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  // Sanitize once on client before ThemeProvider mounts.
  React.useEffect(() => {
    sanitizeStoredTheme();
  }, []);

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </ThemeProvider>
  );
}