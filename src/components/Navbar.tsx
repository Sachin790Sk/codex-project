import Link from "next/link";
import { siteConfig } from "@/config/site";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/videos", label: "Videos" },
  { href: "/news", label: "News" }
];

export function Navbar() {
  return (
    <header className="border-b border-white/5 bg-night/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link
          href="/"
          className="text-lg font-semibold text-neon-green text-glow"
        >
          {siteConfig.name}
        </Link>
        <nav className="flex items-center gap-6 text-sm text-slate-200">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="link-underline transition hover:text-neon-green focus-visible:text-neon-green"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
