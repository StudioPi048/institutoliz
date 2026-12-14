import { ArrowDown, ArrowUpRight, MessagesSquare } from "lucide-react";
import { formation2027, lizDestinations } from "@/lib/liz-destinations";
import { recordAction, type LizActionDetail } from "@/lib/action-events";

const choices = [
  { label: "Formação 2027", note: "Online e presencial em Portugal", url: formation2027.anchor, destinationId: "formacao-2027" },
  { label: "Congresso EntreLaços 2027", note: "Página oficial do encontro", url: "#congresso-2027", destinationId: "congresso-2027" },
  { label: "Editora Liz", note: "Catálogo e publicações · site externo", url: lizDestinations.publisher, destinationId: "editora-liz" },
  { label: "Atendimento com Letícia Baccin", note: "Agendamento pelo WhatsApp · nova aba", url: lizDestinations.appointment, destinationId: "atendimento-leticia", external: true },
  { label: "Ver aulas abertas", note: "Canal Psicogenealogia Liz · nova aba", url: "https://youtube.com/@psicogenealogializ?si=hz8qqaD2TmOb_Q4n", destinationId: "aulas-abertas", external: true },
] as const;

export const Pathways = () => (
  <section id="caminhos" aria-labelledby="caminhos-title" className="liz-pathways">
    <div className="mx-auto grid max-w-7xl lg:grid-cols-[0.76fr_1.24fr]">
      <div className="liz-pathways-intro bg-deep text-deep-foreground">
        <MessagesSquare className="h-6 w-6 text-gold" aria-hidden="true" />
        <h2 id="caminhos-title" className="mt-5 font-display text-3xl font-bold leading-tight md:text-4xl">Escolha por onde começar</h2>
        <p className="mt-4 max-w-[38ch] leading-relaxed text-deep-foreground/85">Percorra a Jornada Liz ou vá diretamente ao que procura.</p>
        <a href="#jornada" onClick={() => recordAction({ action: "navigate", placement: "pathways", destinationId: "jornada" })} className="liz-button liz-button-light mt-7">
          Conhecer a Jornada Liz
          <ArrowDown aria-hidden="true" />
        </a>
      </div>
      <nav aria-label="Atalhos para os caminhos do Instituto" className="liz-pathways-list">
        {choices.map((choice) => (
          <a
            key={choice.url}
            href={choice.url}
            target={"external" in choice && choice.external ? "_blank" : undefined}
            rel={"external" in choice && choice.external ? "noopener noreferrer" : undefined}
            onClick={() => recordAction({ action: "navigate", placement: "pathways", destinationId: choice.destinationId as LizActionDetail["destinationId"] })}
            className="liz-choice group"
          >
            <span className="min-w-0">
              <span className="block font-display text-xl font-bold text-deep">{choice.label}</span>
              <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{choice.note}</span>
            </span>
            <ArrowUpRight className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        ))}
      </nav>
    </div>
  </section>
);
