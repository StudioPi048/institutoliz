import { useEffect, useRef, useState } from "react";
import { LizLogo } from "./Logo";
import { MessageCircle } from "lucide-react";
import { formation2027, lizDestinations } from "@/lib/liz-destinations";

const shortcuts = [
  { name: "Letícia & caminhos", url: "#bio" },
  { name: "Jornada", url: "#jornada" },
  { name: "Formação 2027", url: formation2027.anchor },
  { name: "Sites do LIZ", url: lizDestinations.directory },
];
export const Header = () => {
  const header = useRef<HTMLElement>(null);
  const [active, setActive] = useState(window.location.hash);
  useEffect(() => {
    const element = header.current;
    if (!element) return;
    const measure = () => document.documentElement.style.setProperty("--liz-header-height", `${element.getBoundingClientRect().height / (Number.parseFloat(getComputedStyle(document.documentElement).zoom) || 1)}px`);
    measure();
    const observer = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(measure);
    observer?.observe(element);
    const update = () => setActive(window.location.hash);
    window.addEventListener("hashchange", update);
    return () => { observer?.disconnect(); window.removeEventListener("hashchange", update); };
  }, []);
  return (
    <header ref={header} className="liz-header fixed inset-x-0 top-0 z-50 border-b border-deep/10 bg-background">
      <div className="liz-header-grid mx-auto max-w-7xl">
        <a href="#top" aria-label="Ir ao início" className="liz-brand"><LizLogo /></a>
        <nav aria-label="Navegação principal" className="liz-shortcuts">
          {shortcuts.map(item => <a key={item.url} href={item.url} aria-current={active === item.url ? "location" : undefined} className="relation-link">{item.name}</a>)}
        </nav>
        <a href="https://chat.whatsapp.com/J2xsMF9nqQTBKw1pc28uxG" target="_blank" rel="noopener noreferrer" className="liz-community bg-deep text-primary-foreground" aria-label="Entrar na Sala de Visitas no WhatsApp"><MessageCircle className="h-4 w-4" /><span className="hidden sm:inline">Sala de Visitas</span></a>
      </div>
    </header>
  );
};
