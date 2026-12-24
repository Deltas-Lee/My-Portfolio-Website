"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

type CopyState = "idle" | "copied" | "failed";

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<CopyState>("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), 2400);
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="group inline-flex min-h-12 items-center gap-3 border border-dim px-5 text-[0.95rem] transition-colors duration-300 hover:border-accent-text hover:text-accent-text"
      >
        {state === "copied" ? (
          <Check aria-hidden="true" className="size-4 text-accent-text" />
        ) : (
          <Copy aria-hidden="true" className="size-4" />
        )}
        {state === "copied" ? "Copied" : "Copy email"}
      </button>
      <span role="status" className="sr-only">
        {state === "copied" ? "Email address copied to the clipboard." : null}
        {state === "failed" ? "Could not copy. Select the address and copy it manually." : null}
      </span>
    </>
  );
}
