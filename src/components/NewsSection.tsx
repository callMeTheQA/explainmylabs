import { LAB_NEWS } from "@/lib/news";

export function NewsSection() {
  return (
    <section id="news" className="relative mx-auto w-full max-w-6xl px-4 py-14 sm:px-5 sm:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">Lab news</p>
          <h2 className="font-display mt-2 max-w-xl text-3xl leading-snug text-ink sm:text-4xl">
            What’s happening in blood testing worldwide
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-ink-soft sm:text-base">
            A short roundup of public research and clinic news about blood biomarkers. For curiosity
            only — not a reason to self-diagnose, and not medical advice.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {LAB_NEWS.map((item, index) => (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            className="news-card group reveal overflow-hidden rounded-[1.4rem] border border-[var(--line)] bg-[var(--surface-solid)] shadow-[var(--shadow)] outline-2 outline-offset-4 outline-transparent transition duration-300 hover:-translate-y-1 hover:outline-[var(--hover-outline)]"
            style={{ animationDelay: `${0.05 * index}s` }}
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt={item.imageAlt}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(10,31,36,0.55)] via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 rounded-full bg-[var(--surface-solid)]/92 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
                {item.region}
              </span>
            </div>
            <div className="p-4 sm:p-5">
              <p className="text-xs text-ink-soft">
                {item.source} · {item.dateLabel}
              </p>
              <h3 className="font-display mt-2 text-xl leading-snug text-ink transition group-hover:text-accent">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink-soft">{item.summary}</p>
              <p className="mt-3 text-sm font-semibold text-accent">
                Read source
                <span className="ml-1 inline-block transition group-hover:translate-x-0.5">→</span>
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
