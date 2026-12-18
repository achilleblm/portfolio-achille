"use client";
import { useState } from "react";

export default function CopyEmail({ email, label, done }: { email: string; label: string; done: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      onClick={async () => { try { await navigator.clipboard.writeText(email); setOk(true); setTimeout(() => setOk(false), 1800); } catch {} }}
      className="rounded-full border border-line px-5 py-3 text-sm font-medium transition hover:border-ink"
    >
      {ok ? done : label}
    </button>
  );
}
