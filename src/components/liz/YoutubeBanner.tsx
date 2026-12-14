import { ArrowUpRight, Play, Youtube } from "lucide-react";
import { handleImageError } from "@/lib/image-fallback";

export const openLessons = [
  { id: "KZyH64GcCgM", title: "Como funciona a PSICOGENEALOGIA?", duration: "28:50", note: "Aula recomendada de entrada" },
  { id: "S7FW0j7vXC8", title: "Decifrando os Padrões da Sua Família", duration: "1:52:01", note: "Padrões familiares" },
  { id: "5ni2KzW42xU", title: "ÁRVORE SENSITIVA - ACESSANDO A MEMÓRIA DOS NOSSOS ANTEPASSADOS", duration: "59:19", note: "Memória dos antepassados" },
] as const;

export const handleThumbnailError = (event: React.SyntheticEvent<HTMLImageElement>) => {
  const image = event.currentTarget;
  if (!image.dataset.thumbnailFallback) {
    image.dataset.thumbnailFallback = "true";
    image.src = image.src.replace("maxresdefault.jpg", "hqdefault.jpg");
  } else handleImageError(event);
};

const channels = [
  { title: "Canal Psicogenealogia Liz", description: "Aulas e conversas com Letícia Kuchockowolec Baccin para reconhecer padrões familiares e conhecer o trabalho do Instituto Liz.", cta: "Assistir no YouTube", url: "https://youtube.com/@psicogenealogializ?si=hz8qqaD2TmOb_Q4n" },
  { title: "Canal O Último Testemunho", description: "Vídeos, relatos e reflexões no segundo canal de Letícia no YouTube.", cta: "Conhecer o canal", url: "https://www.youtube.com/channel/UCmNEX5iTolD3ZSCufuSBBvQ" },
];

export const YoutubeBanner = () => (
  <section id="aulas" aria-labelledby="aulas-title" className="liz-youtube bg-secondary">
    <div className="mx-auto max-w-7xl px-6 py-16 md:px-8 md:py-24 lg:px-12">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
        <div>
          <p className="liz-editorial-kicker">Aulas abertas</p>
          <h2 id="aulas-title" className="mt-4 max-w-[22ch] font-display text-4xl font-extrabold leading-tight text-deep md:text-5xl">Psicogenealogia para assistir, ouvir e compreender.</h2>
        </div>
        <p className="max-w-[44ch] text-lg leading-relaxed text-deep/80">Três aulas do canal oficial. Escolha por onde começar e assista no YouTube, com os controles e recursos do próprio canal.</p>
      </div>
      <div className="liz-lessons mt-10">
        {openLessons.map((lesson, index) => (
          <article key={lesson.id} className={`liz-lesson ${index === 0 ? "liz-lesson-featured" : ""}`}>
            <a href={`https://www.youtube.com/watch?v=${lesson.id}`} target="_blank" rel="noopener noreferrer" className="liz-lesson-link group" aria-label={`${lesson.title} — ${lesson.duration} — Abrir no YouTube, nova aba`}>
              <div className="liz-lesson-thumbnail relative overflow-hidden bg-deep">
                <img src={`https://i.ytimg.com/vi/${lesson.id}/maxresdefault.jpg`} alt={`Miniatura oficial: ${lesson.title}`} width={1280} height={720} loading="lazy" decoding="async" onError={handleThumbnailError} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.025]" />
                <span className="liz-lesson-play" aria-hidden="true"><Play className="h-6 w-6 fill-current" /></span>
                <span className="absolute bottom-3 right-3 rounded bg-deep px-2 py-1 text-sm font-semibold text-deep-foreground">{lesson.duration}</span>
              </div>
              <div className="liz-lesson-copy">
                <p className="liz-editorial-kicker">{lesson.note}</p>
                <h3 className="mt-3 font-display text-xl font-bold leading-tight text-deep">{lesson.title}</h3>
                <span className="mt-5 inline-flex items-center gap-2 font-semibold text-primary">Abrir no YouTube<ArrowUpRight className="h-5 w-5" aria-hidden="true" /><span className="sr-only"> · nova aba</span></span>
              </div>
            </a>
          </article>
        ))}
      </div>
      <div className="mt-12">
        <div className="grid border-t border-deep/25 lg:grid-cols-2 lg:gap-10">
          {channels.map((channel) => (
            <a key={channel.url} href={channel.url} target="_blank" rel="noopener noreferrer" className="liz-channel group">
              <span className="min-w-0"><span className="block font-display text-2xl font-bold text-deep">{channel.title}</span><span className="mt-2 block max-w-[62ch] leading-relaxed text-deep/80">{channel.description}</span><span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary"><Play className="h-4 w-4 fill-current" aria-hidden="true" />{channel.cta} · nova aba</span></span>
              <Youtube className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </div>
  </section>
);
