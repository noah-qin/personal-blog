// <meta name="color-scheme"> holds the theme: "light dark" follows the system, "light" or "dark" pins an override.
const META = 'meta[name="color-scheme"]';
const KEY = "theme";
const SYSTEM_DARK = "(prefers-color-scheme: dark)";

// Runs right after the meta, before first paint.
export const themeScript = `try{var t=localStorage.getItem("${KEY}");if(t)document.querySelector('${META}').content=t}catch(e){}`;

function colorSchemeMeta() {
  return document.querySelector(META) as HTMLMetaElement;
}

function systemTheme() {
  return matchMedia(SYSTEM_DARK).matches ? "dark" : "light";
}

export function currentTheme() {
  const { content } = colorSchemeMeta();
  return content === "light" || content === "dark" ? content : systemTheme();
}

export function restoreTheme() {
  try {
    colorSchemeMeta().content = localStorage.getItem(KEY) ?? "light dark";
  } catch {
    // Storage blocked: keep whatever the page shows.
  }
}

export function setTheme(theme: "light" | "dark") {
  // Matching the system undoes the override; storing it would pin the theme against later system changes.
  const override = theme === systemTheme() ? null : theme;
  colorSchemeMeta().content = override ?? "light dark";
  try {
    if (override) localStorage.setItem(KEY, override);
    else localStorage.removeItem(KEY);
  } catch {
    // Storage blocked: the theme still applies to this page.
  }
}

export function watchTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(colorSchemeMeta(), { attributeFilter: ["content"] });
  const system = matchMedia(SYSTEM_DARK);
  system.addEventListener("change", onChange);
  return () => {
    observer.disconnect();
    system.removeEventListener("change", onChange);
  };
}
