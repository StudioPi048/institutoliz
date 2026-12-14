import { ArrowRight, ArrowUpRight } from "lucide-react";
import { publicDirectory } from "@/lib/liz-destinations";

export const Ecosystem = () => (
  <section id="ecossistema" aria-labelledby="sites-liz-title" className="liz-directory bg-primary text-primary-foreground">
    <div className="mx-auto max-w-7xl px-6 py-20 md:px-8 md:py-28 lg:px-12">
      <div className="grid gap-12 xl:grid-cols-[0.34fr_1fr]">
        <div>
          <h2 id="sites-liz-title" className="font-display text-4xl font-extrabold leading-tight tracking-normal md:text-6xl">Sites do LIZ</h2>
          <p className="mt-6 max-w-[38ch] text-lg leading-relaxed text-primary-foreground">Formação, livros, encontros, atendimento e ferramentas do Instituto.</p>
        </div>
        <div className="liz-directory-groups min-w-0">
          {publicDirectory.map((group) => (
            <div key={group.title}>
              <h3 className="border-b border-primary-foreground/40 pb-4 font-display text-2xl font-bold tracking-normal">{group.title}</h3>
              <ul>
                {group.links.map((item) => {
                  const messaging = item.url.startsWith("https://wa.me/");
                  const Icon = item.url.startsWith("#") ? ArrowRight : ArrowUpRight;
                  return (
                    <li key={item.url} className="border-b border-primary-foreground/25">
                      <a href={item.url} target={messaging ? "_blank" : undefined} rel={messaging ? "noopener noreferrer" : undefined} className="group flex min-h-20 items-center justify-between gap-5 py-4 transition-colors hover:bg-deep/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-foreground active:bg-deep/30 sm:px-3">
                        <span className="min-w-0"><span className="block font-display text-xl font-bold leading-snug tracking-normal">{item.name}</span><span className="mt-2 block max-w-[60ch] text-base leading-relaxed text-primary-foreground">{item.description}</span></span>
                        <Icon className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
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