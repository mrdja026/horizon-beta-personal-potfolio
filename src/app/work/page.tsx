import type { Metadata } from "next";
import cv from "@/content/cv.json";

export const metadata: Metadata = { title: "Work — mrdjan.net" };

type CV = {
  summary?: string;
  skills?: string[];
  experience?: { company: string; role: string; period?: string; bullets?: string[] }[];
  projects?: { name: string; description?: string; bullets?: string[] }[];
  education?: { school: string; degree?: string; period?: string }[];
  certifications?: string[];
};

export default function WorkPage() {
  const data = cv as unknown as CV;

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 space-y-10">
      <h1 className="text-3xl font-bold">Client‑facing CV</h1>

      {data.summary && (
        <section>
          <h2 className="text-xl font-semibold mb-2">Summary</h2>
          <p className="text-black/70 dark:text-white/70">{data.summary}</p>
        </section>
      )}

      {data.skills && data.skills.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold mb-2">Skills</h2>
          <ul className="list-disc pl-5 space-y-1">
            {data.skills.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </section>
      )}

      {data.experience && data.experience.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold mb-2">Experience</h2>
          <div className="space-y-4">
            {data.experience.map((e, i) => (
              <div key={i} className="rounded-xl border border-black/10 dark:border-white/10 p-4">
                <div className="font-medium">
                  {e.role} — {e.company}
                </div>
                {e.period && <div className="text-sm opacity-70">{e.period}</div>}
                {e.bullets && (
                  <ul className="list-disc pl-5 mt-2 space-y-1">
                    {e.bullets.map((b, j) => (
                      <li key={j}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {data.projects && data.projects.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold mb-2">Projects</h2>
          <div className="space-y-4">
            {data.projects.map((p, i) => (
              <div key={i} className="rounded-xl border border-black/10 dark:border-white/10 p-4">
                <div className="font-medium">{p.name}</div>
                {p.description && <p className="text-sm opacity-80">{p.description}</p>}
                {p.bullets && (
                  <ul className="list-disc pl-5 mt-2 space-y-1">
                    {p.bullets.map((b, j) => (
                      <li key={j}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {data.education && data.education.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold mb-2">Education</h2>
          <ul className="list-disc pl-5 space-y-1">
            {data.education.map((ed, i) => (
              <li key={i}>
                {ed.degree ? `${ed.degree}, ` : ""}{ed.school}
                {ed.period ? ` — ${ed.period}` : ""}
              </li>
            ))}
          </ul>
        </section>
      )}

      {data.certifications && data.certifications.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold mb-2">Certifications</h2>
          <ul className="list-disc pl-5 space-y-1">
            {data.certifications.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}