import Link from "next/link";
import { newsPosts } from "@/data/news";

export const metadata = {
  title: "News"
};

export default function NewsPage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-16">
      <section>
        <p className="text-xs uppercase tracking-[0.3em] text-neon-green">
          CrackShash Mod Briefings
        </p>
        <h1 className="mt-4 font-mono text-3xl text-slate-100">News</h1>
        <p className="mt-3 max-w-2xl text-sm text-slate-400">
          Signal-rich updates for defenders and operators. Coming soon: automated
          updates.
        </p>
      </section>

      <section className="grid gap-6">
        {newsPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/news/${post.slug}`}
            className="card block px-6 py-6 transition hover:border-neon-green/60"
          >
            <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.3em] text-slate-400">
              <span>{post.category}</span>
              <span aria-hidden="true">•</span>
              <span>{new Date(post.date).toLocaleDateString("en-US")}</span>
            </div>
            <h2 className="mt-3 font-mono text-xl text-neon-green">
              {post.title}
            </h2>
            <p className="mt-3 text-sm text-slate-300">{post.summary}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}
