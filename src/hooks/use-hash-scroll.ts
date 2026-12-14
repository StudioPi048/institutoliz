import { useEffect } from "react";

export function useHashScroll() {
  useEffect(() => {
    let disposed = false;
    let frame = 0;
    let interaction = 0;
    const cancelPending = () => { interaction += 1; cancelAnimationFrame(frame); };
    const scrollToHash = () => {
      const hash = window.location.hash;
      const revision = interaction;
      if (!hash) return;
      const scroll = () => {
        if (disposed || revision !== interaction || window.location.hash !== hash) return;
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          if (disposed || revision !== interaction || window.location.hash !== hash) return;
          let id: string;
          try { id = decodeURIComponent(hash.slice(1)); } catch { return; }
          if (/^jornada-(semente|broto|arvore|floresta)$/.test(id)) id = "jornada";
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
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (link?.getAttribute("href") === window.location.hash) scrollToHash();
    };
    scrollToHash();
    window.addEventListener("hashchange", scrollToHash);
    window.addEventListener("pageshow", scrollToHash);
    document.addEventListener("click", click);
    document.addEventListener("keydown", cancelPending);
    document.addEventListener("pointerdown", cancelPending);
    return () => { disposed = true; cancelAnimationFrame(frame); window.removeEventListener("hashchange", scrollToHash); window.removeEventListener("pageshow", scrollToHash); document.removeEventListener("click", click); document.removeEventListener("keydown", cancelPending); document.removeEventListener("pointerdown", cancelPending); };
  }, []);
}
