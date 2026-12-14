import formationSmall from "@/assets/formacao-caderno-480.webp.asset.json";
import formationLarge from "@/assets/formacao-caderno-960.webp.asset.json";
import { ArrowUpRight } from "lucide-react";
import { handleImageError } from "@/lib/image-fallback";
import { formation2027 } from "@/lib/liz-destinations";

export const Formation2027 = () => (
  <section id="formacao-2027" aria-labelledby="formacao-2027-title" className="liz-formation bg-deep text-deep-foreground">
    <div className="mx-auto max-w-7xl px-6 py-16 md:px-8 md:py-24 lg:px-12">
      <div className="grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
        <figure className="liz-formation-art">
          <img src={formationLarge.url} srcSet={`${formationSmall.url} 480w, ${formationLarge.url} 960w`} sizes="(min-width: 1024px) 42vw, calc(100vw - 48px)" width={960} height={720} loading="lazy" decoding="async" onError={handleImageError} alt="Caderno aberto com um genossociograma, iluminado pela janela" className="h-full w-full object-cover" />
        </figure>
        <div className="min-w-0">
          <p className="liz-editorial-kicker text-gold">Formação profissional</p>
          <h2 id="formacao-2027-title" className="mt-4 font-display text-3xl font-extrabold leading-tight md:text-5xl">Formação em Psicogenealogia 2027</h2>
          <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-deep-foreground/85">Uma formação dedicada à leitura das histórias familiares e ao genossociograma, com caminhos online e presenciais em Portugal.</p>
          <div className="mt-8 grid border-t border-deep-foreground/30 sm:grid-cols-2">
            <a href={formation2027.online} className="liz-formation-link group sm:border-r">
              <span><strong className="block font-display text-2xl">Turma online</strong><span className="mt-2 block text-sm text-deep-foreground/80">Conheça o caminho online.</span></span><ArrowUpRight aria-hidden="true" />
            </a>
            <a href={formation2027.portugal} className="liz-formation-link group">
              <span><strong className="block font-display text-2xl">Turmas presenciais em Portugal</strong><span className="mt-2 block text-sm text-deep-foreground/80">Informações das turmas em Portugal.</span></span><ArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <a href={formation2027.information} className="liz-button liz-button-light mt-7">Conhecer a Formação 2027<ArrowUpRight aria-hidden="true" /></a>
          <p className="mt-4 text-sm leading-relaxed text-deep-foreground/75">Detalhes, valores e calendário nos sites oficiais da formação. A navegação segue na mesma aba.</p>
        </div>
      </div>
    </div>
  </section>
);
