import formationSmall from "@/assets/formacao-caderno-480.webp.asset.json";
import formationLarge from "@/assets/formacao-caderno-960.webp.asset.json";
import { handleImageError } from "@/lib/image-fallback";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formation2027 } from "@/lib/liz-destinations";

export const Formation2027 = () => (
  <section id="formacao-2027" aria-labelledby="formacao-2027-title" className="liz-formation bg-deep text-deep-foreground">
    <div className="mx-auto grid max-w-7xl px-6 py-16 md:px-8 md:py-24 lg:grid-cols-[1.4fr_0.8fr] lg:gap-16 lg:px-12">
      <div className="min-w-0 pb-10 lg:pb-0">
        <h2 id="formacao-2027-title" className="max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-normal md:text-5xl lg:text-6xl">Formação em Psicogenealogia 2027</h2>
        <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-deep-foreground/90">Uma formação dedicada à leitura das histórias familiares e ao genossociograma, com caminhos online e presenciais em Portugal.</p>
        <Button asChild variant="secondary" size="lg" className="mt-8 h-auto min-h-14 w-full justify-between gap-4 whitespace-normal rounded-lg px-5 py-4 text-left text-base font-semibold active:bg-background sm:w-fit">
          <a href={formation2027.information}>Conhecer a Formação 2027<ArrowRight aria-hidden="true" /></a>
        </Button>
        <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-deep-foreground/80">Consulte o site da formação para detalhes, valores e calendário.</p>
      </div>
      <nav aria-label="Turmas da Formação 2027" className="min-w-0 border-t border-deep-foreground/25 bg-secondary px-6 text-secondary-foreground lg:border-t-0">
        {[
          { name: "Turma online", url: formation2027.online, description: "Conheça o caminho online." },
          { name: "Turmas presenciais em Portugal", url: formation2027.portugal, description: "Consulte as informações das turmas em Portugal." },
        ].map((item) => (
          <a key={item.url} href={item.url} className="group flex min-h-28 items-center justify-between gap-5 border-b border-deep/20 py-5 transition-colors last:border-b-0 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary active:bg-background">
            <span className="min-w-0"><span className="block font-display text-xl font-bold leading-snug tracking-normal">{item.name}</span><span className="mt-3 block text-base leading-relaxed text-muted-foreground">{item.description}</span></span>
            <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </a>
        ))}
      </nav>
      <figure className="liz-formation-art">
        <img src={formationLarge.url} srcSet={`${formationSmall.url} 480w, ${formationLarge.url} 960w`} sizes="(min-width: 1280px) 300px, (min-width: 1024px) 24vw, (min-width: 640px) 360px, calc(100vw - 48px)" width={960} height={720} loading="lazy" decoding="async" onError={handleImageError} alt="Caderno aberto com um genossociograma, iluminado pela janela" className="h-full w-full object-contain" />
      </figure>
    </div>
  </section>
);