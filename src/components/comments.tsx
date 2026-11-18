"use client";

import { useEffect, useRef } from "react";
import { currentTheme, watchTheme } from "@/lib/theme";

export function Comments() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const script = document.createElement("script");
    script.src = "https://giscus.app/client.js";
    script.crossOrigin = "anonymous";
    script.async = true;
    const attributes = {
      repo: "noah-qin/personal-blog",
      "repo-id": "R_kgDOVaRTqA",
      category: "Announcements",
      "category-id": "DIC_kwDOVaRTqM4DJzw2",
      mapping: "pathname",
      strict: "0",
      "reactions-enabled": "1",
      "emit-metadata": "0",
      "input-position": "top",
      theme: currentTheme(),
      lang: "en",
      loading: "lazy",
    };
    for (const [key, value] of Object.entries(attributes)) {
      script.setAttribute(`data-${key}`, value);
    }
    container.append(script);

    const unwatch = watchTheme(() => {
      container
        .querySelector<HTMLIFrameElement>("iframe.giscus-frame")
        ?.contentWindow?.postMessage(
          { giscus: { setConfig: { theme: currentTheme() } } },
          "https://giscus.app",
        );
    });

    return () => {
      unwatch();
      container.replaceChildren();
    };
  }, []);

  return <div ref={ref} className="giscus" />;
}
