export function WalkthroughSection() {
  return (
    <section id="walkthrough" className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-5 sm:py-14">
      <div className="overflow-hidden rounded-[1.6rem] border border-[var(--line)] bg-[var(--inverse-surface)] text-[var(--inverse-ink)] shadow-[var(--shadow)]">
        <div className="grid gap-0 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="flex flex-col justify-center p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[color-mix(in_srgb,var(--accent)_80%,white)]">
              1‑minute tour
            </p>
            <h2 className="font-display mt-2 text-3xl leading-snug sm:text-4xl">
              See how ExplainMyLabs works
            </h2>
            <p className="mt-3 text-sm leading-6 text-[color-mix(in_srgb,var(--inverse-ink)_72%,transparent)]">
              Paste a panel, get a calm educational read, unlock for a fuller review. Watch the short
              walkthrough with voice guidance.
            </p>
            <a
              href="/tutorial/explainmylabs-walkthrough.mp4"
              className="btn-accent mt-6 w-fit px-5 text-sm"
              download
            >
              Download MP4
            </a>
          </div>
          <div className="relative bg-black/40 p-3 sm:p-4">
            <video
              className="aspect-video w-full rounded-xl border border-white/10 bg-black object-cover"
              controls
              preload="metadata"
              playsInline
              poster="/images/hero-desk.jpg"
            >
              <source src="/tutorial/explainmylabs-walkthrough.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}
