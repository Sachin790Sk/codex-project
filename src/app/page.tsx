import Link from "next/link";
import { SocialButtons } from "@/components/SocialButtons";
import { siteConfig } from "@/config/site";

export default function HomePage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6 py-16">
      <section className="card relative overflow-hidden px-8 py-12">
        <div className="absolute -right-10 top-6 h-40 w-40 rounded-full bg-neon-green/20 blur-3xl" />
        <div className="relative z-10">
          <p className="text-xs uppercase tracking-[0.3em] text-neon-green">
            Professional Hacker Vibe
          </p>
          <h1 className="mt-4 font-mono text-4xl font-semibold text-glow md:text-5xl">
            {siteConfig.name}
          </h1>
          <p className="mt-4 max-w-xl text-lg text-slate-300">
            {siteConfig.tagline}
          </p>
          <p className="mt-3 max-w-2xl text-sm text-slate-400">
            Field-ready cybersecurity insights, curated tools, and operational tutorials—
            built for defenders who value precision and calm under pressure.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/videos"
              className="rounded-full bg-neon-green px-6 py-3 text-sm font-semibold text-night shadow-glow transition hover:brightness-110"
            >
              Watch Videos
            </Link>
            <Link
              href="/news"
              className="rounded-full border border-neon-green/50 px-6 py-3 text-sm font-semibold text-neon-green transition hover:bg-neon-green/10"
            >
              Read News
            </Link>
          </div>
          <div className="mt-10">
            <SocialButtons />
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {[
          {
            title: "Threat-Ready Content",
            copy: "Stay aligned with real-world attack patterns and defensive playbooks."
          },
          {
            title: "Tool-Centric Walkthroughs",
            copy: "Hands-on tutorials for fast adoption and repeatable workflows."
          },
          {
            title: "Signal Over Noise",
            copy: "Prioritized updates and tactical notes for decision-makers."
          }
        ].map((item) => (
          <div key={item.title} className="card px-6 py-8">
            <h3 className="font-mono text-lg text-neon-green">{item.title}</h3>
            <p className="mt-3 text-sm text-slate-300">{item.copy}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
