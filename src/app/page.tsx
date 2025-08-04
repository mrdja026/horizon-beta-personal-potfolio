"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 space-y-16">
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-[var(--foreground)]">
            Pragmatic engineering that moves the needle.
          </h1>
          <p className="text-lg text-[color:oklab(from var(--foreground) calc(100% - 65%) a b)] dark:text-[color:oklab(from var(--foreground) calc(100% - 20%) a b)]">
            10 years of shipping reliable web software; today, accelerating teams with AI.
          </p>
          <div className="flex gap-4">
            <Link
              href="/work"
              className="inline-flex h-11 items-center rounded-full bg-black text-white px-6 dark:bg-white dark:text-black hover:opacity-90 transition"
            >
              See work
            </Link>
            <Link
              href="/about"
              className="inline-flex h-11 items-center rounded-full border px-6 border-black/15 dark:border-white/20 hover:bg-black/5 dark:hover:bg-white/10 transition"
            >
              About me
            </Link>
          </div>
        </div>
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[color:oklab(from var(--foreground) 20% a b)] dark:border-[color:oklab(from var(--foreground) 30% a b)]">
          <Image
            src="https://picsum.photos/1600/1200"
            alt="Showcase"
            fill
            className="object-cover"
            unoptimized
            priority
          />
          {/* soft animated gradient halo */}
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-6 -z-10 rounded-[32px] blur-3xl"
            style={{
              background:
                "radial-gradient(600px 300px at 30% 10%, rgba(34,113,255,0.18), transparent), radial-gradient(600px 300px at 80% 90%, rgba(0,0,0,0.06), transparent)",
              animation: "pulse 7s ease-in-out infinite",
            }}
          />
        </div>
      </section>

      <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { title: "Full‑stack Web", desc: "End‑to‑end delivery across frontend, backend, and cloud." },
          { title: "Product focus", desc: "UX, performance, and maintainability balanced with speed." },
          { title: "AI‑assisted dev", desc: "Assistants and automations to remove repetitive work." },
          { title: "Tooling & DX", desc: "CI/CD, testing, observability to accelerate teams." },
          { title: "Collaboration", desc: "Clear communication with clients and cross‑functional teams." },
          { title: "Web platform", desc: "Modern Next.js, TypeScript, Tailwind, Node." },
        ].map((item, i) => (
          <div
            key={item.title}
            className={cn(
              "rounded-2xl p-5 backdrop-blur",
              // light: elevate surface for contrast; dark: translucent
              "bg-white/80 dark:bg-white/5",
              "border border-[color:oklab(from var(--foreground) 20% a b)] dark:border-[color:oklab(from var(--foreground) 30% a b)]",
              "opacity-0 translate-y-3 will-change-transform"
            )}
            style={{
              animation: `fadeUp 500ms ease both`,
              animationDelay: `${i * 80}ms`,
            }}
          >
            <h3 className="font-semibold text-[var(--foreground)]">{item.title}</h3>
            <p className="text-sm mt-1 text-[color:oklab(from var(--foreground) calc(100% - 65%) a b)] dark:text-[color:oklab(from var(--foreground) calc(100% - 25%) a b)]">
              {item.desc}
            </p>
          </div>
        ))}
      </section>

      <section className="rounded-2xl p-6 backdrop-blur bg-white/85 dark:bg-white/5 border border-[color:oklab(from var(--foreground) 20% a b)] dark:border-[color:oklab(from var(--foreground) 30% a b)]">
        <h2 className="text-xl font-semibold mb-2 text-[var(--foreground)]">Now</h2>
        <p className="text-[color:oklab(from var(--foreground) calc(100% - 60%) a b)] dark:text-[color:oklab(from var(--foreground) calc(100% - 25%) a b)]">
          Exploring AI assistants to streamline everyday development and operations.
        </p>
      </section>
    </div>
  );
}
