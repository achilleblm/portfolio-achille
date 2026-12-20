/** Simplified, non-confidential diagram for the internal Jaeger-LeCoultre application. */
export default function Flow({ steps, caption }: { steps: string[]; caption: string }) {
  return (
    <figure>
      <ol className="grid gap-2 sm:grid-cols-5 sm:gap-0">
        {steps.map((s, i) => (
          <li key={s} className="relative">
            <div className="flex min-h-[64px] flex-1 items-center rounded-xl border border-white/20 bg-white/[0.06] px-4 py-3 text-[13.5px] leading-snug sm:mr-5 sm:min-h-[84px]">
              {s}
            </div>
            {i < steps.length - 1 && (
              <span aria-hidden className="absolute right-0 top-1/2 hidden -translate-y-1/2 pr-[3px] text-white/50 sm:inline">→</span>
            )}
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 text-[12.5px] opacity-60">{caption}</figcaption>
    </figure>
  );
}
