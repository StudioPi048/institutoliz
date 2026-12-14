import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Share2 } from "lucide-react";
import { handleImageError } from "@/lib/image-fallback";
import seedImg from "@/assets/jornada-semente-960.webp.asset.json";
import seedImgSmall from "@/assets/jornada-semente-480.webp.asset.json";
import sproutImg from "@/assets/jornada-broto-960.webp.asset.json";
import sproutImgSmall from "@/assets/jornada-broto-480.webp.asset.json";
import treeImg from "@/assets/jornada-arvore-960.webp.asset.json";
import treeImgSmall from "@/assets/jornada-arvore-480.webp.asset.json";
import forestImg from "@/assets/jornada-floresta-960.webp.asset.json";
import forestImgSmall from "@/assets/jornada-floresta-480.webp.asset.json";
import { formation2027, lizDestinations } from "@/lib/liz-destinations";
import { recordAction, type LizStageId } from "@/lib/action-events";

const stages = [
  {
    slug: "semente",
    name: "A Semente",
    title: "O despertar da sua história",
    text: "Aqui começa tudo. Você é convidado(a) a olhar para sua história familiar com novos olhos. Na Sala de Visitas e no Mapa do Tesouro, você dá o primeiro passo dentro do Instituto Liz.",
    note: "Mapa do Tesouro apresenta as informações; “Monte sua árvore comigo!” leva diretamente à oferta na Hotmart.",
    image: seedImg.url,
    smallImage: seedImgSmall.url,
    imageAlt: "Semente sobre o solo, sob luz de janela e fio dourado",
    links: [
      { label: "Sala de Visitas", note: "Comunidade no WhatsApp · nova aba", url: "https://chat.whatsapp.com/J2xsMF9nqQTBKw1pc28uxG" },
      { label: "Oferta Monte sua árvore comigo!", note: "Compra na Hotmart · nova aba", url: "https://go.hotmart.com/Q104946299G?dp=1" },
      { label: "Mapa do Tesouro", note: "Site próprio · nova aba", url: lizDestinations.map },
    ],
  },
  {
    slug: "broto",
    name: "O Broto",
    title: "Crescimento com nossas licenciadas",
    text: "O broto representa o cuidado contínuo. Nossas licenciadas oferecem grupos e encontros presenciais para que sua jornada cresça de forma firme, acolhida e em comunidade.",
    note: "Formação presencial em São Paulo · turma de 2026. Consulte a página e o formulário para conhecer a turma; a rede LIZ Indica é um acesso separado.",
    image: sproutImg.url,
    smallImage: sproutImgSmall.url,
    imageAlt: "Broto com duas folhas sobre o solo, sob luz de janela",
    links: [
      { label: "Formação Presencial São Paulo", note: "Turma de 2026 · página da formação · nova aba", url: "https://presencialliz.lovable.app/" },
      { label: "Consultar formulário da turma", note: "São Paulo · turma de 2026 · nova aba", url: "https://docs.google.com/forms/d/e/1FAIpQLScEuGz_1-IFy9xq1CuHUY0-dwRq2csJrf-9Foh3I_DhQlB1-w/viewform" },
      { label: "Ver licenciadas", note: "Rede LIZ Indica · nova aba", url: lizDestinations.professionals },
    ],
  },
  {
    slug: "arvore",
    name: "A Árvore",
    title: "Psicogenealogia para Todos",
    text: "Você se torna árvore: enraizada e com copa generosa. Aprofunde-se na Psicogenealogia e acesse os guias da Editora Liz.",
    image: treeImg.url,
    smallImage: treeImgSmall.url,
    imageAlt: "Árvore com raízes sobre o solo, iluminada pela janela",
    links: [
      { label: "Psicogenealogia", note: "Site do Instituto · nova aba", url: lizDestinations.app },
      { label: "Editora Liz", note: "Guias editoriais · nova aba", url: "https://editoraliz.lovable.app/#guia" },
    ],
  },
  {
    slug: "floresta",
    name: "A Floresta",
    title: "Maestria e formação profissional",
    text: "A floresta é a comunidade de profissionais formados que atendem, ensinam e cuidam. Aqui você se forma como terapeuta e integra a rede de atendimento LKB.",
    image: forestImg.url,
    smallImage: forestImgSmall.url,
    imageAlt: "Conjunto de plantas sobre o solo, unido por um fio dourado",
    links: [
      { label: "Formação 2027", note: "Site oficial · mesma aba", url: formation2027.information },
      { label: "Conhecer os atendimentos", note: "Psicogenealogia e Cabalá · página de modalidades · nova aba", url: lizDestinations.appointmentInformation },
    ],
  },
] as const;

const indexFromHash = () => window.location.hash === "#jornada" ? 0 : stages.findIndex((stage) => window.location.hash === `#jornada-${stage.slug}`);

export const Journey = () => {
  const [active, setActive] = useState(() => Math.max(0, indexFromHash()));
  const [announcement, setAnnouncement] = useState("");
  const stage = stages[active];
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const syncFromHistory = () => {
      const next = indexFromHash();
      if (next >= 0) setActive(next);
    };
    window.addEventListener("popstate", syncFromHistory);
    window.addEventListener("hashchange", syncFromHistory);
    return () => {
      window.removeEventListener("popstate", syncFromHistory);
      window.removeEventListener("hashchange", syncFromHistory);
    };
  }, []);

  const select = (index: number) => {
    const nextStage = stages[index];
    setActive(index);
    setAnnouncement("");
    window.history.pushState({ journeyStage: nextStage.slug }, "", `#jornada-${nextStage.slug}`);
    recordAction({ action: "select_stage", placement: "journey", destinationId: "jornada", stage: nextStage.slug as LizStageId });
  };

  const move = (event: React.KeyboardEvent, index: number) => {
    let next: number;
    if (event.key === "ArrowRight") next = (index + 1) % stages.length;
    else if (event.key === "ArrowLeft") next = (index + stages.length - 1) % stages.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = stages.length - 1;
    else return;
    event.preventDefault();
    select(next);
    tabs.current[next]?.focus({ preventScroll: true });
  };

  const copyLink = async (url: string) => {
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(url);
      else {
        const field = document.createElement("textarea");
        field.value = url;
        field.setAttribute("readonly", "");
        field.className = "sr-only";
        document.body.appendChild(field);
        field.select();
        const copied = document.execCommand("copy");
        field.remove();
        if (!copied) throw new Error("copy unavailable");
      }
      setAnnouncement("Link da etapa copiado.");
      recordAction({ action: "copy_link", placement: "journey", destinationId: "jornada", stage: stage.slug });
    } catch {
      setAnnouncement("Não foi possível copiar. Use o endereço do navegador.");
    }
  };

  const share = async () => {
    const url = new URL(window.location.href);
    url.search = "";
    url.hash = `jornada-${stage.slug}`;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: `${stage.name} — Jornada Liz`, url: url.toString() });
        setAnnouncement("Etapa compartilhada.");
        recordAction({ action: "share", placement: "journey", destinationId: "jornada", stage: stage.slug });
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
        await copyLink(url.toString());
      }
    } else await copyLink(url.toString());
  };

  return (
    <section id="jornada" aria-labelledby="jornada-title" className="liz-journey">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-8 md:py-24 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[0.58fr_1.42fr] lg:items-end">
          <div>
            <p className="liz-editorial-kicker">Jornada Liz</p>
            <h2 id="jornada-title" className="mt-4 font-display text-4xl font-extrabold leading-tight text-deep md:text-5xl">Uma jornada em quatro movimentos.</h2>
          </div>
          <p className="max-w-[48ch] text-lg leading-relaxed text-deep/80 lg:justify-self-end">Escolha a etapa que mais se aproxima do seu momento atual.</p>
        </div>

        <div className="journey-track mt-10 grid grid-cols-4" role="tablist" aria-label="Etapas da Jornada Liz">
          <span className="journey-line" aria-hidden="true"><span className="journey-line-progress" style={{ transform: `scaleX(${active / (stages.length - 1)})` }} /></span>
          {stages.map((item, index) => (
            <button
              ref={(element) => { tabs.current[index] = element; }}
              role="tab"
              id={`journey-tab-${item.slug}`}
              aria-controls={`journey-panel-${item.slug}`}
              aria-selected={active === index}
              tabIndex={active === index ? 0 : -1}
              onKeyDown={(event) => move(event, index)}
              key={item.slug}
              type="button"
              onClick={() => select(index)}
              className="journey-tab group"
            >
              <span className="journey-dot" aria-hidden="true"><span /></span>
              <span className="mt-3 block font-display text-sm font-bold leading-tight sm:text-base md:text-lg">{item.name}</span>
            </button>
          ))}
        </div>

        {stages.map((item, index) => index !== active ? <div key={item.slug} hidden role="tabpanel" id={`journey-panel-${item.slug}`} aria-labelledby={`journey-tab-${item.slug}`} /> : null)}
        <div className="liz-journey-panel" role="tabpanel" id={`journey-panel-${stage.slug}`} aria-labelledby={`journey-tab-${stage.slug}`} tabIndex={0}>
          <div key={`copy-${stage.slug}`} className="liz-journey-details journey-copy">
            <p className="liz-editorial-kicker">{stage.name} · etapa {active + 1} de 4</p>
            <h3 className="mt-4 font-display text-3xl font-extrabold leading-tight text-deep md:text-4xl">{stage.title}</h3>
            <p className="mt-5 text-lg leading-relaxed text-deep/80">{stage.text}</p>
            {("note" in stage) && <p className="mt-4 border-l border-gold pl-4 text-sm leading-relaxed text-muted-foreground">{stage.note}</p>}
            <div className="mt-7 grid gap-3">
              {stage.links.map((link) => {
                const sameTab = link.url === formation2027.information;
                return (
                  <a key={link.url} href={link.url} target={sameTab ? undefined : "_blank"} rel={sameTab ? undefined : "noopener noreferrer"} className={`liz-journey-link group ${stage.slug === "broto" && link.url.includes("docs.google.com") ? "liz-journey-link-discreet" : ""} ${stage.slug === "broto" && link.url === lizDestinations.professionals ? "liz-journey-link-network" : ""}`}>
                    <span><span className="block font-semibold">{link.label}</span><span className="mt-1 block text-xs font-medium text-deep-foreground/80">{link.note}</span></span>
                    <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              <button type="button" onClick={share} className="liz-share-button"><Share2 aria-hidden="true" />Compartilhar etapa</button>
              <span className="min-h-6 text-sm font-medium text-primary" role="status" aria-live="polite">{announcement && <span className="inline-flex items-center gap-2"><Check className="h-4 w-4" aria-hidden="true" />{announcement}</span>}</span>
            </div>
          </div>
          <div className="liz-journey-media relative overflow-hidden bg-secondary">
            <img
              key={stage.slug}
              src={stage.image}
              srcSet={`${stage.smallImage} 480w, ${stage.image} 960w`}
              sizes="(min-width: 1280px) 620px, (min-width: 1024px) 50vw, calc(100vw - 48px)"
              width={960}
              height={720}
              loading="lazy"
              decoding="async"
              alt={stage.imageAlt}
              onError={handleImageError}
              className="journey-media-image absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
