import { ArrowRight, ArrowUpRight } from "lucide-react";
import { publicDirectory } from "@/lib/liz-destinations";

export const Ecosystem = () => (
  <section id="ecossistema" aria-labelledby="sites-liz-title" className="liz-directory bg-deep text-deep-foreground">
    <div className="mx-auto max-w-7xl px-6 py-16 md:px-8 md:py-24 lg:px-12">
      <div className="grid gap-10 lg:grid-cols-[0.34fr_1fr]">
        <div>
          <p className="liz-editorial-kicker text-gold">Índice do Instituto</p>
          <h2 id="sites-liz-title" className="mt-4 font-display text-4xl font-extrabold leading-tight md:text-5xl">Sites do LIZ</h2>
          <p className="mt-5 max-w-[38ch] text-lg leading-relaxed text-deep-foreground/85">Formação, livros, encontros, atendimento e ferramentas do Instituto.</p>
          <p className="mt-5 max-w-[38ch] border-l border-gold pl-4 text-sm leading-relaxed text-deep-foreground/75">Os sites abrem nesta aba. O atendimento por WhatsApp abre em nova aba.</p>
        </div>
        <div className="liz-directory-groups min-w-0">
          <nav aria-label="Grupos dos Sites do LIZ" className="liz-directory-index">
            {publicDirectory.map((group, index) => <a key={group.title} href={`#sites-grupo-${index + 1}`}>{group.title}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" /></a>)}
          </nav>
          {publicDirectory.map((group, index) => (
            <div key={group.title} id={`sites-grupo-${index + 1}`} className="liz-directory-group">
              <h3 className="border-b border-deep-foreground/40 pb-3 font-display text-xl font-bold">{group.title}</h3>
              <ul>
                {group.links.map((item) => {
                  const messaging = item.url.startsWith("https://wa.me/");
                  const internal = item.url.startsWith("#");
                  const Icon = internal ? ArrowRight : ArrowUpRight;
                  return (
                    <li key={item.url} className="border-b border-deep-foreground/20">
                      <a href={item.url} target={messaging ? "_blank" : undefined} rel={messaging ? "noopener noreferrer" : undefined} className="liz-directory-link group">
                        <span className="min-w-0"><span className="block font-display text-lg font-bold leading-snug">{item.name}</span><span className="liz-directory-description mt-1 block max-w-[60ch] text-sm leading-relaxed text-deep-foreground/75">{item.description}</span>{messaging && <span className="sr-only">Abre em nova aba.</span>}</span>
                        <Icon className="h-5 w-5 shrink-0 text-gold transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
