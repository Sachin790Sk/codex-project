import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-night/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold text-slate-200">{siteConfig.name}</p>
          <p className="mt-1">{siteConfig.tagline}</p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link className="hover:text-neon-green" href="/videos">
            Videos
          </Link>
          <Link className="hover:text-neon-green" href="/news">
            News
          </Link>
          <a
            className="hover:text-neon-green"
            href={siteConfig.socials.youtube}
            target="_blank"
            rel="noreferrer"
          >
            YouTube
          </a>
        </div>
      </div>
    </footer>
  );
}
