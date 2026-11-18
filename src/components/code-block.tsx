"use client";

import { type ComponentProps, useRef, useState } from "react";

export function CodeBlock(props: ComponentProps<"pre">) {
  const ref = useRef<HTMLPreElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [status, setStatus] = useState("");

  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(ref.current?.innerText ?? "");
      setStatus("Copied");
    } catch {
      setStatus("Copy failed");
    }
    timer.current = setTimeout(() => setStatus(""), 2000);
  }

  return (
    <div className="relative my-6">
      <pre
        ref={ref}
        {...props}
        className="overflow-auto rounded-xl bg-zinc-900 p-5 font-mono text-sm text-zinc-200"
      />
      <div className="absolute top-2 right-2 flex items-center gap-2 text-xs">
        {/* Visible feedback and live region in one; outside the button so it is announced. */}
        <output className="text-zinc-300">{status}</output>
        <button
          type="button"
          aria-label="Copy code"
          onClick={copy}
          className="cursor-pointer rounded-md bg-zinc-800 px-2 py-1.5 text-zinc-300"
        >
          Copy
        </button>
      </div>
    </div>
  );
}
