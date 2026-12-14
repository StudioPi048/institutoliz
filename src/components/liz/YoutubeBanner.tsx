import avatar from "@/assets/leticia-youtube.webp";
import { ArrowUpRight, Play, Youtube } from "lucide-react";
import { handleImageError } from "@/lib/image-fallback";

const channels = [
  { title: "Canal Psicogenealogia Liz", description: "Aulas e conversas com Letícia Kuchockowolec Baccin para reconhecer padrões familiares e conhecer o trabalho do Instituto Liz.", cta: "Assistir no YouTube", url: "https://youtube.com/@psicogenealogializ?si=hz8qqaD2TmOb_Q4n" },
  { title: "Canal O Último Testemunho", description: "Vídeos, relatos e reflexões no segundo canal de Letícia no YouTube.", cta: "Conhecer o canal", url: "https://www.youtube.com/channel/UCmNEX5iTolD3ZSCufuSBBvQ" },
];

export const YoutubeBanner = () => (
  <section id="aulas" aria-labelledby="aulas-title" className="liz-youtube bg-secondary">
    <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:px-8 md:py-24 lg:grid-cols-[0.66fr_1.34fr] lg:px-12">
      <div className="liz-youtube-art relative overflow-hidden bg-background">
        <img src={avatar} alt="Letícia Kuchockowolec Baccin no canal Psicogenealogia Liz" width={1600} height={1600} loading="lazy" decoding="async" onError={handleImageError} className="absolute inset-0 h-full w-full object-cover object-top" />
        <Youtube className="absolute bottom-5 left-5 h-10 w-10 rounded-md bg-primary p-2 text-primary-foreground" aria-hidden="true" />
      </div>
      <div className="min-w-0 self-center">
        <p className="liz-editorial-kicker">Aulas abertas</p>
        <h2 id="aulas-title" className="mt-4 max-w-[18ch] font-display text-4xl font-extrabold leading-tight text-deep md:text-5xl">Psicogenealogia para assistir, ouvir e compreender.</h2>
        <div className="mt-8 border-t border-deep/25">
          {channels.map((channel) => (
            <a key={channel.url} href={channel.url} target="_blank" rel="noopener noreferrer" className="liz-channel group">
              <span className="min-w-0"><span className="block font-display text-2xl font-bold text-deep">{channel.title}</span><span className="mt-2 block max-w-[62ch] leading-relaxed text-deep/80">{channel.description}</span><span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary"><Play className="h-4 w-4 fill-current" aria-hidden="true" />{channel.cta} · nova aba</span></span>
              <ArrowUpRight className="h-6 w-6 shrink-0 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </div>
  </section>
);
