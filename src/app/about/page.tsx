import type { Metadata } from "next";

export const metadata: Metadata = { title: "About — mrdjan.net" };

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-xl border border-black/10 dark:border-white/10 p-4 text-center">
      <div className="text-2xl font-semibold">{value}</div>
      <div className="text-sm opacity-70">{label}</div>
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-black/10 dark:border-white/10 px-3 py-1 text-xs">
      {children}
    </span>
  );
}

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 space-y-12">
      <header className="space-y-3">
        <h1 className="text-4xl font-bold tracking-tight">Engineering that ships outcomes</h1>
        <p className="text-black/70 dark:text-white/70 max-w-3xl">
          I’m a full‑stack engineer with a product mindset. Over the last decade I’ve helped teams ship performant web
          software that moves the needle — lately focusing on AI‑assisted tools that automate repetitive work so people can
          focus on impact.
        </p>
        <div className="flex gap-2 flex-wrap">
          <Badge>Full‑stack Web</Badge>
          <Badge>AI‑assisted Dev</Badge>
          <Badge>Outcomes over output</Badge>
          <Badge>Leadership & Collaboration</Badge>
        </div>
      </header>

      <section className="grid sm:grid-cols-3 gap-4">
        <Stat value="10+ yrs" label="Professional experience" />
        <Stat value="40+%" label="Avg. lead‑time reduction" />
        <Stat value="99.9%" label="Uptime targets shipped" />
      </section>

      <section className="rounded-2xl border border-black/10 dark:border-white/10 p-6 space-y-4">
        <h2 className="text-xl font-semibold">Principles</h2>
        <ul className="grid sm:grid-cols-2 gap-3 text-sm">
          <li className="rounded-xl border border-black/10 dark:border-white/10 p-4">
            Ship value early. Prototypes and iterations beat big‑bang bets.
          </li>
          <li className="rounded-xl border border-black/10 dark:border-white/10 p-4">
            Own the DX: fast CI, solid tests, clear observability.
          </li>
          <li className="rounded-xl border border-black/10 dark:border-white/10 p-4">
            Design for performance and maintainability — not just happy paths.
          </li>
          <li className="rounded-xl border border-black/10 dark:border-white/10 p-4">
            Communicate clearly. Align stakeholders. Unblock teams.
          </li>
        </ul>
      </section>

      <section className="rounded-2xl p-6 space-y-3 bg-white/85 dark:bg-white/5 border border-[color:oklab(from var(--foreground) 20% a b)] dark:border-[color:oklab(from var(--foreground) 30% a b)]">
        <h2 className="text-xl font-semibold text-[var(--foreground)]">Now</h2>
        <p className="text-[color:oklab(from var(--foreground) calc(100% - 60%) a b)] dark:text-[color:oklab(from var(--foreground) calc(100% - 25%) a b)]">
          Applying AI to accelerate delivery: assistants that generate scaffolds, PRs, and routine changes; background
          jobs that keep projects tidy; and internal tools that reduce cycle time from idea to shipped feature.
        </p>
      </section>
    </div>
  );
}