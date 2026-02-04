import { notFound } from "next/navigation";
import { newsPosts } from "@/data/news";

type NewsPageProps = {
  params: { slug: string };
};

export const dynamicParams = false;

export function generateStaticParams() {
  return newsPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: NewsPageProps) {
  const post = newsPosts.find((item) => item.slug === params.slug);

  if (!post) {
    return { title: "News" };
  }

  return {
    title: post.title,
    description: post.summary
  };
}

export default function NewsDetailPage({ params }: NewsPageProps) {
  const post = newsPosts.find((item) => item.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-10 px-6 py-16">
      <header className="card px-8 py-10">
        <p className="text-xs uppercase tracking-[0.3em] text-neon-green">
          {post.category}
        </p>
        <h1 className="mt-4 font-mono text-3xl text-slate-100">{post.title}</h1>
        <p className="mt-3 text-sm text-slate-400">
          {new Date(post.date).toLocaleDateString("en-US", {
            dateStyle: "long"
          })}
        </p>
        <p className="mt-6 text-base text-slate-200">{post.summary}</p>
      </header>

      <section className="space-y-4 text-sm text-slate-300">
        {post.content.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>
    </div>
  );
}
