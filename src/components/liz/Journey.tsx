import { useRef, useState } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { handleImageError } from "@/lib/image-fallback";
import seedImg from "@/assets/jornada-semente-960.webp.asset.json";
import seedImgSmall from "@/assets/jornada-semente-480.webp.asset.json";
import sproutImg from "@/assets/jornada-broto-960.webp.asset.json";
import sproutImgSmall from "@/assets/jornada-broto-480.webp.asset.json";
import treeImg from "@/assets/jornada-arvore-960.webp.asset.json";
import treeImgSmall from "@/assets/jornada-arvore-480.webp.asset.json";
import forestImg from "@/assets/jornada-floresta-960.webp.asset.json";
import forestImgSmall from "@/assets/jornada-floresta-480.webp.asset.json";
import { Button } from "@/components/ui/button";
import { formation2027 } from "@/lib/liz-destinations";

const stages = [
  {
    name: "A Semente",
    title: "O despertar da sua história",
    text: "Aqui começa tudo. Você é convidado(a) a olhar para sua história familiar com novos olhos. Na Sala de Visitas e no Mapa do Tesouro, você dá o primeiro passo dentro do Instituto Liz.",
    image: seedImg.url,
    smallImage: seedImgSmall.url,
    imageAlt: "Semente sobre o solo, sob luz de janela e fio dourado",
    links: [
      { label: "Sala de Visitas", url: "https://chat.whatsapp.com/J2xsMF9nqQTBKw1pc28uxG" },
      { label: "Mapa do Tesouro", url: "https://go.hotmart.com/Q104946299G?dp=1" },
    ],
  },
  {
    name: "O Broto",
    title: "Crescimento com nossas licenciadas",
    text: "O broto representa o cuidado contínuo. Nossas licenciadas oferecem grupos e encontros presenciais para que sua jornada cresça de forma firme, acolhida e em comunidade.",
    image: sproutImg.url,
    smallImage: sproutImgSmall.url,
    imageAlt: "Broto com duas folhas sobre o solo, sob luz de janela",
    links: [
      { label: "Ver Licenciadas", url: "https://presencialliz.lovable.app/" },
      { label: "Inscrição Presencial", url: "https://docs.google.com/forms/d/e/1FAIpQLScEuGz_1-IFy9xq1CuHUY0-dwRq2csJrf-9Foh3I_DhQlB1-w/viewform" },
    ],
  },
  {
    name: "A Árvore",
    title: "Psicogenealogia para Todos",
    text: "Você se torna árvore: enraizada e com copa generosa. Aprofunde-se na Psicogenealogia e acesse os guias da Editora Liz.",
    image: treeImg.url,
    smallImage: treeImgSmall.url,
    imageAlt: "Árvore com raízes sobre o solo, iluminada pela janela",
    links: [
      { label: "Psicogenealogia", url: "https://psicogenealogializ.lovable.app/" },
      { label: "Editora Liz", url: "https://editoraliz.lovable.app/#guia" },
    ],
  },
  {
    name: "A Floresta",
    title: "Maestria e formação profissional",
    text: "A floresta é a comunidade de profissionais formados que atendem, ensinam e cuidam. Aqui você se forma como terapeuta e integra a rede de atendimento LKB.",
    image: forestImg.url,
    smallImage: forestImgSmall.url,
    imageAlt: "Conjunto de plantas sobre o solo, unido por um fio dourado",
    links: [
      { label: "Formação 2027", url: formation2027.information },
      { label: "Atendimento LKB", url: "https://atendimentolkb.lovable.app" },
    ],
  },
];

export const Journey = () => {
  const [active, setActive] = useState(0);
  const stage = stages[active];
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const move = (event: React.KeyboardEvent, index: number) => {
    let next: number;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % stages.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index + stages.length - 1) % stages.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = stages.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus({ preventScroll: true });
  };

  return (
    <section id="jornada" className="liz-journey bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[0.42fr_1fr]">
          <div>
            <h2 className="font-display text-4xl font-extrabold leading-none text-deep md:text-6xl">Uma jornada em quatro movimentos.</h2>
            <p className="mt-6 max-w-[42ch] leading-relaxed text-deep/80">Escolha a etapa que mais se aproxima do seu momento atual.</p>
          </div>

          <div>
            <div className="relation-axis grid grid-cols-2 border-t border-deep/20 md:grid-cols-4" role="tablist" aria-label="Etapas da Jornada Liz">
              {stages.map((item, index) => (
                <Button
                  variant="ghost"
                  ref={element => { tabs.current[index] = element; }}
                  role="tab"
                  id={`journey-tab-${index}`}
                  aria-controls={`journey-panel-${index}`}
                  aria-selected={active === index}
                  tabIndex={active === index ? 0 : -1}
                  onKeyDown={event => move(event, index)}
                  key={item.name}
                  type="button"
                  onClick={() => setActive(index)}
                  className={`liz-journey-tab h-auto whitespace-normal rounded-none min-h-24 border-b border-deep/20 px-3 py-4 text-left transition-colors md:border-r ${active === index ? "bg-deep text-primary-foreground" : "text-deep hover:bg-background"}`}
                >
                  <span className={`text-xs font-semibold ${active === index ? "text-[hsl(var(--gold))]" : "text-primary"}`}>0{index + 1}</span>
                  <span className="mt-2 block font-display text-lg font-bold">{item.name}</span>
                </Button>
              ))}
            </div>

            {stages.map((item, index) => index !== active ? <div key={item.name} hidden role="tabpanel" id={`journey-panel-${index}`} aria-labelledby={`journey-tab-${index}`} /> : null)}
            <div className="liz-journey-panel grid bg-background" role="tabpanel" id={`journey-panel-${active}`} aria-labelledby={`journey-tab-${active}`} tabIndex={0}>
              <div className="liz-journey-details flex flex-col justify-center px-7 py-10 md:px-10">
                <h3 className="font-display text-3xl font-extrabold leading-tight text-deep md:text-4xl">{stage.title}</h3>
                <p className="mt-5 leading-relaxed text-deep/80">{stage.text}</p>
                <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2">
                  {stage.links.map((link) => (
                    <a key={link.url} href={link.url} target={link.url === formation2027.information ? undefined : "_blank"} rel={link.url === formation2027.information ? undefined : "noopener noreferrer"} className="group inline-flex min-h-[52px] items-center gap-3 rounded-lg bg-primary px-4 font-semibold text-primary-foreground transition-colors hover:bg-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary-foreground/[0.14]" aria-hidden="true"><ExternalLink className="h-4 w-4" /></span>
                      {link.label}
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  ))}
                </div>
              </div>
              <div className="liz-journey-media relative overflow-hidden">
                <img
                  key={stage.name}
                  src={stage.image}
                  srcSet={`${stage.smallImage} 480w, ${stage.image} 960w`}
                  sizes="(min-width: 1280px) 345px, (min-width: 1024px) 27vw, (min-width: 768px) 43vw, calc(100vw - 48px)"
                  width={960}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  alt={stage.imageAlt}
                  onError={handleImageError}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
