import { siteConfig } from "@/config/site";

const socials = [
  { label: "Instagram", href: siteConfig.socials.instagram },
  { label: "Threads", href: siteConfig.socials.threads },
  { label: "YouTube", href: siteConfig.socials.youtube },
  { label: "Facebook", href: siteConfig.socials.facebook }
];

export function SocialButtons() {
  return (
    <div className="flex flex-wrap gap-3">
      {socials.map((social) => (
        <a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-white/10 bg-panel/80 px-4 py-2 text-xs uppercase tracking-[0.2em] text-slate-200 transition hover:border-neon-green hover:text-neon-green"
        >
          {social.label}
        </a>
      ))}
    </div>
  );
}
