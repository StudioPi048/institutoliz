import { useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Menu, MessageCircle, X } from "lucide-react";
import { LizLogo } from "./Logo";
import { formation2027, lizDestinations } from "@/lib/liz-destinations";
import { recordAction } from "@/lib/action-events";

const shortcuts = [
  { name: "Jornada", url: "#jornada" },
  { name: "Formação 2027", url: formation2027.anchor },
  { name: "EntreLaços 2027", url: "#congresso-2027" },
  { name: "Letícia", url: "#bio" },
  { name: "Sites do LIZ", url: lizDestinations.directory },
];

export const Header = () => {
  const header = useRef<HTMLElement>(null);
  const [active, setActive] = useState(window.location.hash);
  const [open, setOpen] = useState(false);
  const destinationAfterClose = useRef<string | null>(null);

  useEffect(() => {
    const element = header.current;
    if (!element) return;
    const measure = () => document.documentElement.style.setProperty("--liz-header-height", `${element.getBoundingClientRect().height / (Number.parseFloat(getComputedStyle(document.documentElement).zoom) || 1)}px`);
    measure();
    const observer = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(measure);
    observer?.observe(element);
    const update = () => setActive(window.location.hash);
    window.addEventListener("hashchange", update);
    window.addEventListener("popstate", update);
    return () => {
      observer?.disconnect();
      window.removeEventListener("hashchange", update);
      window.removeEventListener("popstate", update);
    };
  }, []);

  const menuState = (next: boolean) => {
    setOpen(next);
    recordAction({ action: next ? "open_menu" : "close_menu", placement: "header", destinationId: "menu" });
  };

  return (
    <header ref={header} className="liz-header fixed inset-x-0 top-0 z-50 border-b border-deep/15 bg-background">
      <div className="liz-header-inner mx-auto flex max-w-[90rem] items-center">
        <a href="#top" aria-label="Instituto Liz — ir ao início" className="liz-brand shrink-0"><LizLogo /></a>
        <a href={formation2027.anchor} className="liz-mobile-formation relation-link" aria-label="Formação 2027 em Psicogenealogia">Formação 2027</a>
        <nav aria-label="Navegação principal" className="liz-desktop-nav">
          {shortcuts.map((item) => <a key={item.url} href={item.url} aria-current={active === item.url || (item.url === "#jornada" && active.startsWith("#jornada-")) ? "location" : undefined} className="relation-link">{item.name}</a>)}
        </nav>
        <a href="https://chat.whatsapp.com/J2xsMF9nqQTBKw1pc28uxG" target="_blank" rel="noopener noreferrer" className="liz-header-community" aria-label="Entrar na Sala de Visitas no WhatsApp — abre em nova aba">
          <MessageCircle className="h-4 w-4" aria-hidden="true" /><span>Sala de Visitas</span>
        </a>
        <Dialog.Root open={open} onOpenChange={menuState}>
          <Dialog.Trigger asChild>
            <button type="button" className="liz-menu-trigger" aria-label="Abrir menu"><Menu aria-hidden="true" /></button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-[70] bg-deep/70 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
            <Dialog.Content onCloseAutoFocus={(event) => {
              const destination = destinationAfterClose.current;
              destinationAfterClose.current = null;
              if (!destination) return;
              event.preventDefault();
              requestAnimationFrame(() => {
                const section = document.getElementById(destination.slice(1));
                if (!section) return;
                section.scrollIntoView({ behavior: "instant", block: "start" });
                const target = section.querySelector<HTMLElement>("h1, h2, h3") ?? section;
                target.setAttribute("tabindex", "-1");
                target.focus({ preventScroll: true });
              });
            }} className="liz-menu-content fixed inset-y-0 right-0 z-[80] flex w-[min(92vw,26rem)] flex-col bg-background p-6 shadow-elegant data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right">
              <div className="flex items-start justify-between gap-4 border-b border-deep/20 pb-5">
                <div className="min-w-0">
                  <Dialog.Title className="font-display text-2xl font-bold text-deep">Navegação</Dialog.Title>
                  <Dialog.Description className="mt-2 text-sm leading-relaxed text-muted-foreground">Escolha uma seção do Instituto Liz.</Dialog.Description>
                </div>
                <Dialog.Close asChild>
                  <button type="button" className="liz-icon-button shrink-0" aria-label="Fechar menu"><X aria-hidden="true" /></button>
                </Dialog.Close>
              </div>
              <nav aria-label="Menu móvel" className="mt-3" onClick={(event) => {
                const link = event.target instanceof Element ? event.target.closest("a") : null;
                const href = link?.getAttribute("href");
                if (!event.defaultPrevented && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey && href?.startsWith("#")) destinationAfterClose.current = href;
              }}>
                {shortcuts.map((item) => (
                  <Dialog.Close asChild key={item.url}>
                    <a href={item.url} className="liz-menu-link">{item.name}<ArrowUpRight aria-hidden="true" /></a>
                  </Dialog.Close>
                ))}
                <Dialog.Close asChild>
                  <a href={lizDestinations.publisher} className="liz-menu-link">Editora Liz<ArrowUpRight aria-hidden="true" /></a>
                </Dialog.Close>
                <Dialog.Close asChild>
                  <a href="#outros-caminhos" className="liz-menu-link">Atendimento<ArrowUpRight aria-hidden="true" /></a>
                </Dialog.Close>
                <Dialog.Close asChild>
                  <a href="#caminhos" className="liz-menu-link">Escolhas diretas<ArrowUpRight aria-hidden="true" /></a>
                </Dialog.Close>
                <Dialog.Close asChild>
                  <a href="https://chat.whatsapp.com/J2xsMF9nqQTBKw1pc28uxG" target="_blank" rel="noopener noreferrer" className="liz-menu-link"><span className="min-w-0"><span className="block">Sala de Visitas</span><span className="mt-1 block font-body text-xs font-medium text-muted-foreground">WhatsApp · nova aba</span></span><ArrowUpRight aria-hidden="true" /></a>
                </Dialog.Close>
              </nav>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  );
};
