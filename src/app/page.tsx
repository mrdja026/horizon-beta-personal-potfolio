import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 space-y-16">
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Full‑stack Engineer pivoting to AI tooling
          </h1>
          <p className="text-lg text-black/70 dark:text-white/70">
            10 years building web products end‑to‑end. Now focused on assistants and automations that remove repetitive daily tasks.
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
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-black/10 dark:border-white/10">
          <Image src="/placeholder-hero.jpg" alt="Placeholder" fill className="object-cover" />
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
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="rounded-2xl border border-black/10 dark:border-white/10 p-5 bg-white/60 dark:bg-white/5 backdrop-blur"
          >
            <h3 className="font-semibold">{item.title}</h3>
            <p className="text-sm text-black/70 dark:text-white/70 mt-1">{item.desc}</p>
          </motion.div>
        ))}
      </section>

      <section className="rounded-2xl border border-black/10 dark:border-white/10 p-6 bg-white/60 dark:bg-white/5 backdrop-blur">
        <h2 className="text-xl font-semibold mb-2">Now</h2>
        <p className="text-black/70 dark:text-white/70">
          Exploring AI assistants to streamline everyday development and operations.
        </p>
      </section>
    </div>
  );
}
