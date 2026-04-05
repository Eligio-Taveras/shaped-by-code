"use client";

import { useEffect, useRef } from "react";

export default function Giscus() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current || ref.current.hasChildNodes()) return;

    const script = document.createElement("script");
    script.src = "https://giscus.app/client.js";
    script.setAttribute("data-repo", "Eligio-Taveras/shaped-by-code");
    script.setAttribute("data-repo-id", ""); // Fill after enabling Giscus
    script.setAttribute("data-category", "Blog Comments");
    script.setAttribute("data-category-id", ""); // Fill after enabling Giscus
    script.setAttribute("data-mapping", "pathname");
    script.setAttribute("data-strict", "0");
    script.setAttribute("data-reactions-enabled", "1");
    script.setAttribute("data-emit-metadata", "0");
    script.setAttribute("data-input-position", "top");
    script.setAttribute("data-theme", "noborder_dark");
    script.setAttribute("data-lang", "en");
    script.setAttribute("data-loading", "lazy");
    script.crossOrigin = "anonymous";
    script.async = true;

    ref.current.appendChild(script);
  }, []);

  return (
    <section className="mt-20 pt-10 border-t border-[var(--color-border)]">
      <h2 className="text-sm font-mono font-medium uppercase tracking-widest text-[var(--color-muted)] mb-8">
        Comments
      </h2>
      <div ref={ref} />
    </section>
  );
}
