export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-6">
      <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
        SE <span className="text-orange">GrowthX</span>
      </h1>
      <p className="mt-4 max-w-xl text-center text-lg text-muted-foreground">
        AI agents and custom software that actually ship.
      </p>
      <div className="mt-8 flex gap-4">
        <a
          href="/contact"
          className="inline-flex h-12 items-center justify-center rounded-lg bg-orange px-6 text-sm font-semibold text-white transition-colors hover:bg-orange-hover"
        >
          Book a free strategy call
        </a>
        <a
          href="/work"
          className="inline-flex h-12 items-center justify-center rounded-lg border border-border px-6 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
        >
          See our work
        </a>
      </div>
    </div>
  );
}
