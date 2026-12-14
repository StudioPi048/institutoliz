import leticia from "@/assets/leticia-mahatma-editorial-1680.webp.asset.json";
import leticiaSmall from "@/assets/leticia-mahatma-editorial-800.webp.asset.json";
import { ArrowDownRight, Play } from "lucide-react";
import { handleImageError } from "@/lib/image-fallback";
import { recordAction } from "@/lib/action-events";

export const Hero = () => (
  <section id="top" aria-labelledby="hero-title" className="liz-hero pt-[var(--liz-header-height)]">
    <div className="liz-hero-grid mx-auto grid max-w-[90rem]">
      <div className="liz-hero-copy flex min-w-0 flex-col justify-center bg-background">
        <div className="liz-hero-copy-inner">
          <p className="liz-editorial-kicker">Instituto Liz · Psicogenealogia</p>
          <h1 id="hero-title" className="liz-hero-title mt-4 font-display font-extrabold text-deep">
            Toda história deixa marcas.
            <span className="mt-2 block font-editorial font-medium italic text-primary">Compreendê-las abre caminhos.</span>
          </h1>
          <p className="liz-hero-summary max-w-[58ch] leading-relaxed text-deep/80">
            O Instituto Liz reúne formação, leitura, atendimento e conteúdo para quem deseja reconhecer padrões familiares e fazer escolhas mais conscientes.
          </p>
          <div className="liz-hero-actions flex flex-col gap-3 sm:flex-row">
            <a href="#caminhos" onClick={() => recordAction({ action: "navigate", placement: "hero", destinationId: "caminhos" })} className="liz-button liz-button-primary group">
              Encontrar meu caminho
              <ArrowDownRight className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
            <a href="https://youtube.com/@psicogenealogializ?si=hz8qqaD2TmOb_Q4n" target="_blank" rel="noopener noreferrer" onClick={() => recordAction({ action: "navigate", placement: "hero", destinationId: "aulas-abertas" })} className="liz-button liz-button-outline" aria-label="Ver aulas abertas no YouTube — abre em nova aba">
              <Play className="fill-current" aria-hidden="true" />
              Ver aulas abertas
            </a>
          </div>
        </div>
      </div>
      <figure className="liz-portrait relative min-w-0 bg-secondary">
        <div className="liz-portrait-frame relative h-full overflow-hidden">
          <img
            src={leticia.url}
            srcSet={`${leticiaSmall.url} 800w, ${leticia.url} 1680w`}
            sizes="(min-width: 1440px) 1440px, 100vw"
            alt="Letícia Kuchockowolec Baccin, fundadora do Instituto Liz"
            width={1680}
            height={1128}
            loading="eager"
            decoding="async"
            onError={handleImageError}
            className="liz-portrait-image absolute inset-0 h-full w-full object-cover"
            {...{ fetchpriority: "high" }}
          />
        </div>
        <figcaption className="liz-portrait-caption">
          <a href="#bio" className="relation-link font-display text-lg font-bold text-deep">Letícia Kuchockowolec Baccin</a>
          <span className="mt-1 block text-sm text-muted-foreground">Fundadora do Instituto Liz · conheça sua trajetória</span>
        </figcaption>
      </figure>
    </div>
  </section>
);
