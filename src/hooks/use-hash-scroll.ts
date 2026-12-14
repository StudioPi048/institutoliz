import { useEffect } from "react";

// Native fragment navigation can happen before the SPA has mounted its sections.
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
          try {
            id = decodeURIComponent(hash.slice(1));
          } catch {
            return;
          }
          document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" });
        });
      };
      // Font loading can shift sections; settle layout before the initial jump.
      if (document.fonts?.status === "loading") {
        void document.fonts.ready.then(scroll);
      } else {
        scroll();
      }
    };
    scrollToHash();
    window.addEventListener("hashchange", scrollToHash);
    window.addEventListener("pageshow", scrollToHash);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", scrollToHash);
      window.removeEventListener("pageshow", scrollToHash);
    };
  }, []);
}