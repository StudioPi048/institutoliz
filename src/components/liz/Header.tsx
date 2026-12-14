import { LizLogo } from "./Logo";
import { MessageCircle } from "lucide-react";
import { formation2027, lizDestinations } from "@/lib/liz-destinations";

export const Header = () => (
  <header className="fixed inset-x-0 top-0 z-50 border-b border-deep/10 bg-background">
    <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-4 px-5 md:px-8 lg:flex-nowrap lg:px-12">
      <a href="#top" aria-label="Ir ao início" className="flex h-16 shrink-0 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary lg:h-[76px]">
        <LizLogo />
      </a>
      <nav className="order-last grid h-24 w-full grid-cols-2 items-center gap-x-4 py-1 text-sm font-semibold text-deep lg:order-none lg:ml-auto lg:flex lg:h-auto lg:w-auto lg:gap-5" aria-label="Navegação principal">
        {[
          { name: "Letícia & caminhos", url: "#bio" },
          { name: "Jornada", url: "#jornada" },
          { name: "Formação 2027", url: formation2027.anchor },
          { name: "Sites do LIZ", url: lizDestinations.directory },
        ].map((item) => (
          <a key={item.url} href={item.url} className="relation-link flex min-h-11 items-center transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary active:text-primary">{item.name}</a>
        ))}
      </nav>
      <a href="https://chat.whatsapp.com/J2xsMF9nqQTBKw1pc28uxG" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg bg-deep px-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 active:bg-primary" aria-label="Entrar na Sala de Visitas no WhatsApp">
        <MessageCircle className="h-4 w-4" /><span className="hidden sm:inline">Sala de Visitas</span>
      </a>
    </div>
  </header>
);