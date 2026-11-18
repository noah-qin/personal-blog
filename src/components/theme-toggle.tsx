"use client";

import { useLayoutEffect } from "react";
import { currentTheme, restoreTheme, setTheme } from "@/lib/theme";

export function ThemeToggle() {
  // Re-apply after React's dev remount resets <head>, and follow changes made in other tabs.
  useLayoutEffect(() => {
    restoreTheme();
    addEventListener("storage", restoreTheme);
    return () => removeEventListener("storage", restoreTheme);
  }, []);

  function toggle() {
    const next = currentTheme() === "dark" ? "light" : "dark";
    const apply = () => setTheme(next);

    // Cross-fade the whole page, iframes included, instead of letting each element repaint on its own.
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) apply();
    else document.startViewTransition(apply);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="size-7 cursor-pointer text-2xl text-muted"
    >
      <span className="dark:hidden">
        <span aria-hidden="true">☾</span>
        <span className="sr-only">Switch to dark theme</span>
      </span>
      <span className="hidden dark:inline">
        <span aria-hidden="true">☀</span>
        <span className="sr-only">Switch to light theme</span>
      </span>
    </button>
  );
}
