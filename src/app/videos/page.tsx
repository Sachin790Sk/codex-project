import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Videos"
};

export default function VideosPage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6 py-16">
      <section>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-neon-green">
              CrackShash Mod Library
            </p>
            <h1 className="mt-4 font-mono text-3xl text-slate-100">
              Featured Videos
            </h1>
            <p className="mt-3 text-sm text-slate-400">
              Curated drops from the archive. Update this list in
              <span className="font-semibold text-slate-200"> src/config/site.ts</span>.
            </p>
          </div>
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {siteConfig.featuredVideos.map((video) => (
            <div key={video.id} className="card overflow-hidden">
              <div className="relative aspect-video w-full">
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src={`https://www.youtube.com/embed/${video.id}`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="px-5 py-4">
                <h3 className="font-mono text-lg text-neon-green">{video.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-mono text-2xl text-slate-100">Upcoming</h2>
        <p className="mt-2 text-sm text-slate-400">
          Early look at the next drops and lab walkthroughs.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {siteConfig.upcomingVideos.map((video) => (
            <div key={video.title} className="card px-6 py-6">
              <p className="text-xs uppercase tracking-[0.3em] text-neon-green">
                ETA {video.eta}
              </p>
              <h3 className="mt-3 font-mono text-lg text-slate-100">
                {video.title}
              </h3>
              <p className="mt-3 text-sm text-slate-400">{video.note}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
