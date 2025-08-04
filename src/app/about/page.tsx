import type { Metadata } from "next";

export const metadata: Metadata = { title: "About — mrdjan.net" };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 space-y-6">
      <h1 className="text-3xl font-bold">About</h1>
      <p>
        I like reading, and I code both for fun and for money. I enjoy exploring new things in tech — that curiosity
        brought me to Horizon beta. I’m currently focused on applying AI to streamline everyday development and
        operational tasks.
      </p>
    </div>
  );
}