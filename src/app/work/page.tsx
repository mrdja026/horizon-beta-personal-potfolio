import type { Metadata } from "next";
import cv from "../../../content/cv.json";

export const metadata: Metadata = { title: "Work — mrdjan.net" };

type CV = {
  summary?: string;
  skills?: string[];
  experience?: { company: string; role: string; period?: string; bullets?: string[] }[];
  projects?: { name: string; description?: string; bullets?: string[] }[];
  education?: { school: string; degree?: string; period?: string }[];
  certifications?: string[];
};

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full px-3 py-1 text-xs bg-white/85 dark:bg-white/5 border border-[color:oklab(from var(--foreground) 20% a b)] dark:border-[color:oklab(from var(--foreground) 30% a b)]">
      {children}
    </span>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl p-5 backdrop-blur bg-white/85 dark:bg-white/5 border border-[color:oklab(from var(--foreground) 20% a b)] dark:border-[color:oklab(from var(--foreground) 30% a b)]">
      {children}
    </div>
  );
}

function Divider() {
  return <hr className="my-8 border-[color:oklab(from var(--foreground) 20% a b)] dark:border-[color:oklab(from var(--foreground) 30% a b)]" />;
}

function KPI({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-xl p-4 text-center backdrop-blur bg-white/85 dark:bg-white/5 border border-[color:oklab(from var(--foreground) 20% a b)] dark:border-[color:oklab(from var(--foreground) 30% a b)]">
      <div className="text-2xl font-semibold text-[var(--foreground)]">{value}</div>
      <div className="text-xs text-[color:oklab(from var(--foreground) calc(100% - 60%) a b)] dark:text-[color:oklab(from var(--foreground) calc(100% - 25%) a b)]">{label}</div>
    </div>
  );
}

export default function WorkPage() {
  const data = cv as unknown as CV;

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 space-y-12 relative">
      {/* Lead strip with KPIs */}
      <header className="grid md:grid-cols-2 gap-6 items-start">
        <div className="space-y-3">
          <h1 className="text-4xl font-bold tracking-tight text-[var(--foreground)]">Client‑facing CV</h1>
          <p className="text-[color:oklab(from var(--foreground) calc(100% - 60%) a b)] dark:text-[color:oklab(from var(--foreground) calc(100% - 25%) a b)]">
            Full‑stack engineering focused on outcomes. I partner with product and leadership to ship reliable,
            fast software — and I use AI assistants to compress cycle time and raise team throughput.
          </p>
          <div className="flex gap-2 flex-wrap">
            <Pill>Delivery & Impact</Pill>
            <Pill>AI‑assisted Dev</Pill>
            <Pill>Performance</Pill>
            <Pill>Leadership</Pill>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <KPI value="10+ yrs" label="Experience" />
          <KPI value="40+%" label="Lead‑time cut" />
          <KPI value="99.9%" label="Uptime targets" />
        </div>
      </header>

      <Divider />

      {data.summary && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-[var(--foreground)]">Positioning</h2>
          <Card>
            <p className="text-[color:oklab(from var(--foreground) calc(100% - 60%) a b)] dark:text-[color:oklab(from var(--foreground) calc(100% - 25%) a b)]">
              {data.summary}
            </p>
          </Card>
        </section>
      )}

      {data.skills && data.skills.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-[var(--foreground)]">Core skills</h2>
          <div className="flex gap-2 flex-wrap">
            {data.skills.map((s, i) => (
              <Pill key={i}>{s}</Pill>
            ))}
          </div>
        </section>
      )}

      {data.experience && data.experience.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-[var(--foreground)]">Experience</h2>
          <div className="space-y-4">
            {data.experience.map((e, i) => (
              <Card key={i}>
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div className="font-medium text-[var(--foreground)]">
                    {e.role} — {e.company}
                  </div>
                  {e.period && <div className="text-sm text-[color:oklab(from var(--foreground) calc(100% - 60%) a b)] dark:text-[color:oklab(from var(--foreground) calc(100% - 25%) a b)]">{e.period}</div>}
                </div>
                {e.bullets && e.bullets.length > 0 && (
                  <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
                    {e.bullets.map((b, j) => (
                      <li key={j} className="text-[color:oklab(from var(--foreground) calc(100% - 60%) a b)] dark:text-[color:oklab(from var(--foreground) calc(100% - 25%) a b)]">{b}</li>
                    ))}
                  </ul>
                )}
              </Card>
            ))}
          </div>
        </section>
      )}

      {data.projects && data.projects.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-[var(--foreground)]">Selected projects</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {data.projects.map((p, i) => (
              <Card key={i}>
                <div className="font-medium text-[var(--foreground)]">{p.name}</div>
                {p.description && <p className="text-sm text-[color:oklab(from var(--foreground) calc(100% - 60%) a b)] dark:text-[color:oklab(from var(--foreground) calc(100% - 25%) a b)]">{p.description}</p>}
                {p.bullets && p.bullets.length > 0 && (
                  <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
                    {p.bullets.map((b, j) => (
                      <li key={j} className="text-[color:oklab(from var(--foreground) calc(100% - 60%) a b)] dark:text-[color:oklab(from var(--foreground) calc(100% - 25%) a b)]">{b}</li>
                    ))}
                  </ul>
                )}
              </Card>
            ))}
          </div>
        </section>
      )}

      {(data.education && data.education.length > 0) || (data.certifications && data.certifications.length > 0) ? (
        <section className="grid md:grid-cols-2 gap-4">
          {data.education && data.education.length > 0 && (
            <Card>
              <h3 className="font-semibold mb-2 text-[var(--foreground)]">Education</h3>
              <ul className="space-y-1 text-sm">
                {data.education.map((ed, i) => (
                  <li key={i} className="text-[color:oklab(from var(--foreground) calc(100% - 60%) a b)] dark:text-[color:oklab(from var(--foreground) calc(100% - 25%) a b)]">
                    <span className="font-medium text-[var(--foreground)]">{ed.school}</span>
                    {ed.degree ? `, ${ed.degree}` : ""} {ed.period ? ` — ${ed.period}` : ""}
                  </li>
                ))}
              </ul>
            </Card>
          )}
          {data.certifications && data.certifications.length > 0 && (
            <Card>
              <h3 className="font-semibold mb-2 text-[var(--foreground)]">Certifications</h3>
              <ul className="space-y-1 text-sm">
                {data.certifications.map((c, i) => (
                  <li key={i} className="text-[color:oklab(from var(--foreground) calc(100% - 60%) a b)] dark:text-[color:oklab(from var(--foreground) calc(100% - 25%) a b)]">{c}</li>
                ))}
              </ul>
            </Card>
          )}
        </section>
      ) : null}
    </div>
  );
}