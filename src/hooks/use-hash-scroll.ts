import { useEffect } from "react";

export function useHashScroll() {
  useEffect(() => {
    let disposed = false;
    let frame = 0;
    const scrollToHash = () => {
      const hash = window.location.hash;
      if (!hash) return;
      const scroll = () => {
        if (disposed || window.location.hash !== hash) return;
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          let id: string;
          try { id = decodeURIComponent(hash.slice(1)); } catch { return; }
          const section = document.getElementById(id);
          if (!section) return;
          section.scrollIntoView({ behavior: "instant", block: "start" });
          const target = section.querySelector<HTMLElement>("h1, h2, h3") ?? section;
          target.setAttribute("tabindex", "-1");
          target.focus({ preventScroll: true });
        });
      };
      if (document.fonts?.status === "loading") void document.fonts.ready.then(scroll);
      else scroll();
    };
    const click = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (link?.getAttribute("href") === window.location.hash) scrollToHash();
    };
    scrollToHash();
    window.addEventListener("hashchange", scrollToHash);
    window.addEventListener("pageshow", scrollToHash);
    document.addEventListener("click", click);
    return () => { disposed = true; cancelAnimationFrame(frame); window.removeEventListener("hashchange", scrollToHash); window.removeEventListener("pageshow", scrollToHash); document.removeEventListener("click", click); };
  }, []);
}
