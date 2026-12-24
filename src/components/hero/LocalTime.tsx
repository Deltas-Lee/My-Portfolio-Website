"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/data/site";

const formatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: site.timeZone,
});

function subscribe(onChange: () => void): () => void {
  const id = window.setInterval(onChange, 15_000);
  return () => window.clearInterval(id);
}

const getSnapshot = (): string => formatter.format(new Date());
// Render nothing on the server so the client never mismatches.
const getServerSnapshot = (): string => "";

/** Johannesburg local time, ticking quietly. `large` is the clock for the hero rail. */
export function LocalTime({ large = false }: { large?: boolean }) {
  const time = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (large) {
    return (
      <p>
        <span className="block font-mono text-[clamp(2.4rem,3.6vw,3.4rem)] leading-none tracking-tight text-fg tabular-nums">
          {time || "--:--"}
        </span>
        <span className="eyebrow mt-3 block">
          Johannesburg <span className="text-dim">SAST</span>
        </span>
      </p>
    );
  }

  return (
    <p className="text-sm text-mute">
      <span className="text-fg">Johannesburg</span>
      <span aria-hidden="true" className="mx-2 text-line-strong">
        /
      </span>
      <span className="font-mono tabular-nums">{time || "--:--"}</span>
      <span className="ml-1.5 font-mono text-xs text-dim">SAST</span>
    </p>
  );
}
