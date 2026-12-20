/** Simplified, non-confidential diagram for the internal Jaeger-LeCoultre application: a vertical, numbered pipeline. */
export default function Flow({ steps, caption }: { steps: string[]; caption: string }) {
  return (
    <figure>
      <ol className="relative space-y-2">
        <span aria-hidden className="absolute bottom-6 left-[19px] top-6 w-px bg-white/20" />
        {steps.map((s, i) => (
          <li key={s} className="relative flex items-center gap-4">
            <span className="relative z-10 grid h-10 w-10 flex-none place-items-center rounded-full border border-white/25 bg-panel text-[13px] tabular-nums">{i + 1}</span>
            <span className="flex-1 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-[14.5px] leading-snug">{s}</span>
          </li>
        ))}
      </ol>
      <figcaption className="mt-4 text-[12.5px] opacity-60">{caption}</figcaption>
    </figure>
  );
}
