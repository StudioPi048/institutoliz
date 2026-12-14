import type { LucideIcon } from "lucide-react";
import { ArrowUpRight, BookMarked, BookOpen, Building2, CalendarDays, Clock3, Mail, MessageCircle, Network, Play, ScrollText, Sprout, TreePine, Youtube } from "lucide-react";
import booksImg from "@/assets/livros.webp";
import leticiaPortraitImg from "@/assets/leticia-480.webp.asset.json";
import leticiaYoutubeImg from "@/assets/leticia-youtube.webp";
import salaVisitasImg from "@/assets/sala-visitas.webp";
import { handleImageError } from "@/lib/image-fallback";
import { lizDestinations } from "@/lib/liz-destinations";
import { BookBanner } from "./BookBanner";

const ANAPAULA_WHATSAPP = "https://wa.me/5544991318081";
const LETICIA_WHATSAPP = "https://wa.me/5548996299166?text=Quero%20agendar%20atendimento%20com%20Let%C3%ADcia%20Baccin";
const CORPORATE_WHATSAPP = "https://wa.me/5548996299166?text=Gostaria%20de%20informa%C3%A7%C3%B5es%20para%20contratar%20Let%C3%ADcia%20Baccin%20para%20palestra%20em%20evento%20corporativo";
const GEOVANNA_WHATSAPP = "https://wa.me/5548991618458?text=Quero%20receber%20a%20agenda%20atualizada%20de%20cursos%2C%20palestras%20e%20eventos%20e%20informa%C3%A7%C3%B5es%20para%20inscri%C3%A7%C3%A3o%20no%20pr%C3%B3ximo%20congresso";
const BOOK_CLUB_URL = "https://hotmart.com/pt-br/marketplace/produtos/clube-do-livro-de-psicogenealogia-com-leticia-kuchockowolec-baccin/H101221528D";
const whatsappMessage = (message: string) => ANAPAULA_WHATSAPP + "?text=" + encodeURIComponent(message);

const courses = [
  {
    title: "Psicogenealogia para Todos",
    description: "O ponto de partida para conhecer a própria história e os padrões herdados da família.",
    workload: "Formato introdutório · carga horária reduzida",
    detail: "A equipe informa a carga horária vigente e a próxima turma",
    url: whatsappMessage("Quero conhecer o curso Psicogenealogia para Todos e confirmar a carga horária."),
    cta: "Pedir informações",
    destination: "Conversar pelo WhatsApp",
    icon: Sprout,
    image: salaVisitasImg,
  },
  {
    title: "Psicogenealogia na Prática",
    description: "Conteúdo gravado e orientação para participar das próximas aulas ao vivo com Letícia Baccin.",
    workload: "Aulas gravadas + encontros ao vivo",
    detail: "Carga horária e calendário confirmados pela equipe",
    url: "https://hotmart.com/pt-br/marketplace/produtos/psicogenealogia-basica/O97660733Q",
    cta: "Ver o curso",
    destination: "Abrir na Hotmart",
    icon: Network,
    image: leticiaYoutubeImg,
  },
  {
    title: "Monte sua Árvore Comigo",
    description: "Uma experiência guiada para organizar informações, vínculos e repetições da sua árvore genealógica.",
    workload: "Curso guiado",
    detail: "Carga horária e próxima edição confirmadas pela equipe",
    url: whatsappMessage("Quero informações sobre o curso Monte sua Árvore Comigo e sua carga horária."),
    cta: "Pedir informações",
    destination: "Conversar pelo WhatsApp",
    icon: TreePine,
    image: booksImg,
  },
];

const clubBooks = [
  { title: "Meus Antepassados", author: "Anne Ancelin Schützenberger", detail: "Estudo individual disponível na Hotmart", url: "https://hotmart.com/pt-br/marketplace/produtos/estudo-de-psicogenealogia-sobre-o-livro-meus-antepassados-de-anne-ancelin-schutzenberger/P103026810V", destination: "Abrir na Hotmart" },
  { title: "Sair do Duelo", author: "Anne Ancelin Schützenberger", detail: "Estudo individual disponível na Hotmart", url: "https://hotmart.com/pt-br/marketplace/produtos/leitura-do-livro-salir-del-duelo-de-anne-ancelin-schutzenberger/L104618768X", destination: "Abrir na Hotmart" },
  { title: "Segredos Familiares", author: "Diana Paris", detail: "Leitura finalizada · solicite disponibilidade", url: whatsappMessage("Quero adquirir o estudo de Psicogenealogia sobre o livro Segredos Familiares, de Diana Paris."), destination: "Pedir pelo WhatsApp" },
];

const paths = [
  { title: "Cabalá aplicada à Psicogenealogia", description: "Aprofunde a aplicação prática da Cabalá no cotidiano e na leitura da história familiar.", note: "Requer Psicogenealogia para Todos", url: whatsappMessage("Quero começar pelo pré-requisito Psicogenealogia para Todos para depois cursar Cabalá aplicada à Psicogenealogia."), cta: "Começar pelo pré-requisito", destination: "WhatsApp", icon: ScrollText },
  { title: "Atendimento com Letícia Baccin", description: "Agende um atendimento individual diretamente pelo WhatsApp.", url: LETICIA_WHATSAPP, cta: "Agendar pelo WhatsApp", destination: "WhatsApp", icon: MessageCircle },
  { title: "LIZ Indica", description: "Conheça a rede oficial de profissionais formadas no método Liz.", url: lizDestinations.professionals, cta: "Encontrar uma profissional", destination: "site LIZ Indica", icon: Network },
  { title: "Agenda, palestras e congressos", description: "Geovanna atualiza a agenda de cursos, eventos e palestras e informa como se inscrever no próximo congresso.", url: GEOVANNA_WHATSAPP, cta: "Consultar agenda e inscrições", destination: "WhatsApp", icon: CalendarDays },
  { title: "Canal Psicogenealogia Liz", description: "Aulas e conversas gratuitas para compreender sua história familiar.", url: "https://youtube.com/@psicogenealogializ?si=hz8qqaD2TmOb_Q4n", cta: "Assistir no YouTube", destination: "YouTube", icon: Youtube },
  { title: "Fale conosco", description: "Fale com Anapaula sobre cursos, inscrições e a jornada Liz.", url: whatsappMessage("Olá, Anapaula. Quero informações sobre o Instituto LIZ."), cta: "Conversar com Anapaula", destination: "WhatsApp", icon: Mail },
  { title: "Contrate Letícia Baccin", description: "Capacitações e palestras sobre promoção de saúde mental nas empresas.", url: CORPORATE_WHATSAPP, cta: "Solicitar proposta", destination: "WhatsApp", icon: Building2 },
  { title: "Canal O Último Testemunho", description: "Vídeos, relatos e reflexões no segundo canal de Letícia no YouTube.", url: "https://www.youtube.com/channel/UCmNEX5iTolD3ZSCufuSBBvQ", cta: "Conhecer o canal", destination: "YouTube", icon: Play },
];

const ExternalNote = ({ children }: { children: React.ReactNode }) => <span className="mt-2 block text-xs font-medium text-primary-foreground/80">{children} · nova aba</span>;

export const ImportantLinks = () => (
  <>
    <section id="bio" aria-labelledby="bio-title" className="liz-bio bg-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:px-8 md:py-24 lg:grid-cols-[0.62fr_1.38fr] lg:gap-16 lg:px-12">
        <div>
          <p className="liz-editorial-kicker">Letícia Baccin</p>
          <p className="mt-4 max-w-xs leading-relaxed text-muted-foreground">Fundadora do Instituto Liz, docente internacional, autora e palestrante TEDx.</p>
          <figure className="liz-bio-portrait mt-7 max-w-sm overflow-hidden">
            <img src={leticiaPortraitImg.url} alt="Letícia Kuchockowolec Baccin, fundadora do Instituto Liz" width={480} height={599} loading="lazy" decoding="async" onError={handleImageError} className="h-full w-full object-cover object-top" />
          </figure>
        </div>
        <div className="self-center">
          <h2 id="bio-title" className="max-w-4xl font-display text-4xl font-extrabold leading-tight text-deep md:text-5xl">Das leis às histórias familiares: uma trajetória dedicada a compreender o que nos antecede.</h2>
          <div className="mt-7 max-w-[72ch] space-y-4 text-lg leading-relaxed text-deep/80">
            <p>Letícia Kuchockowolec Baccin atuou por 25 anos como advogada e foi sócia e cofundadora de um dos maiores escritórios de advocacia do Brasil. Hoje, é fundadora do Instituto Liz e da Escola Liz.</p>
            <details className="liz-bio-details">
              <summary>Ler trajetória completa<span className="sr-only"> de Letícia Kuchockowolec Baccin</span></summary>
              <div className="space-y-4 pt-5">
                <p>É pós-graduada em Parapsicologia Clínica, possui formação em Neurociências e aprofunda seus estudos em Cabalá. Une histórias reais, ciência, espiritualidade e comportamento humano em formações no Brasil, em Portugal e em países de língua portuguesa.</p>
                <p>Autora de 12 obras, leva essa pesquisa a livros, cursos e encontros internacionais — uma trajetória que transforma experiência em caminhos de compreensão acessíveis a diferentes públicos.</p>
              </div>
            </details>
          </div>
        </div>
      </div>
    </section>

    <section id="cursos" aria-labelledby="cursos-title" className="bg-secondary">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-8 md:py-24 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[0.36fr_1fr]">
          <div><p className="liz-editorial-kicker">Cursos</p><h2 id="cursos-title" className="mt-4 font-display text-4xl font-extrabold leading-tight text-deep md:text-5xl">Cursos para diferentes profundidades.</h2></div>
          <div className="border-t border-deep/25">
            {courses.map((course) => {
              const Icon: LucideIcon = course.icon;
              return (
                <a key={course.title} href={course.url} target="_blank" rel="noopener noreferrer" className="liz-course group">
                  <div className="liz-course-art relative overflow-hidden bg-background">
                    <img src={course.image} alt="" width={640} height={420} loading="lazy" decoding="async" onError={handleImageError} className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]" aria-hidden="true" />
                    <Icon className="absolute bottom-3 left-3 h-9 w-9 rounded-md bg-background p-2 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-deep">{course.title}</h3>
                    <p className="mt-3 leading-relaxed text-deep/80">{course.description}</p>
                  </div>
                  <div>
                    <div className="flex gap-3 text-sm leading-relaxed text-deep/80"><Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" /><div><strong className="block font-semibold text-deep">{course.workload}</strong>{course.detail}</div></div>
                    <span className="liz-button liz-button-primary mt-5 w-fit"><span>{course.cta}<ExternalNote>{course.destination}</ExternalNote></span><ArrowUpRight aria-hidden="true" /></span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>

    <section id="clube-do-livro" aria-labelledby="clube-title" className="bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-8 md:py-24 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div>
            <BookOpen className="h-7 w-7 text-primary" aria-hidden="true" />
            <h2 id="clube-title" className="mt-5 font-display text-4xl font-extrabold text-deep md:text-5xl">Clube do Livro</h2>
            <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-deep/80">Encontros semanais ao vivo, às quartas-feiras, das 8h às 9h. As reuniões são gravadas e ficam disponíveis na Hotmart enquanto a assinatura estiver ativa.</p>
            <a href={BOOK_CLUB_URL} target="_blank" rel="noopener noreferrer" className="liz-button liz-button-primary mt-7"><span>Fazer minha inscrição<ExternalNote>Inscrição na Hotmart</ExternalNote></span><ArrowUpRight aria-hidden="true" /></a>
            <figure className="mt-8 aspect-[16/7] overflow-hidden bg-secondary"><img src={booksImg} alt="Livros e estudos do Instituto Liz" width={1600} height={679} loading="lazy" decoding="async" onError={handleImageError} className="h-full w-full object-cover" /></figure>
          </div>
          <div className="self-center"><BookBanner /></div>
        </div>
        <div className="mt-12 border-t border-deep/25">
          <h3 className="py-5 font-display text-2xl font-bold text-deep">Estudos do Clube</h3>
          <div className="liz-shelf">
            {clubBooks.map((book) => (
              <a key={book.title} href={book.url} target="_blank" rel="noopener noreferrer" className="liz-shelf-entry group">
                <span className="study-spine" aria-hidden="true"><BookMarked /><span>Estudo</span></span>
                <span className="min-w-0"><span className="block font-display text-xl font-bold text-deep">{book.title}</span><span className="mt-2 block text-sm leading-relaxed text-deep/80">{book.author} · {book.detail}</span><span className="mt-3 block text-xs font-semibold text-primary">{book.destination} · nova aba</span></span>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>

    <section id="outros-caminhos" aria-labelledby="outros-title" className="bg-secondary">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-8 md:py-24 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[0.36fr_1fr]">
          <div><p className="liz-editorial-kicker">Atendimento e contato</p><h2 id="outros-title" className="mt-4 font-display text-4xl font-extrabold leading-tight text-deep md:text-5xl">Outros caminhos</h2><p className="mt-5 max-w-[40ch] leading-relaxed text-deep/80">Atendimento, agenda, canais e contato com as pessoas certas.</p></div>
          <div className="border-t border-deep/25">
            {paths.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title}>
                <a href={item.url} target="_blank" rel="noopener noreferrer" className="liz-path group">
                  <span className="flex h-12 w-12 items-center justify-center rounded-md bg-background text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground" aria-hidden="true"><Icon className="h-5 w-5" /></span>
                  <span><span className="block font-display text-xl font-bold text-deep">{item.title}</span>{"note" in item && item.note && <span className="mt-2 block text-xs font-semibold text-primary">{item.note}</span>}</span>
                  <span><span className="block leading-relaxed text-deep/80">{item.description}</span><span className="mt-3 block text-sm font-semibold text-primary">{item.cta}</span><span className="mt-1 block text-xs font-medium text-muted-foreground">Abre no {item.destination} · nova aba</span></span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
                {item.url === LETICIA_WHATSAPP && <a href={lizDestinations.appointmentInformation} target="_blank" rel="noopener noreferrer" className="liz-button liz-button-outline mb-6 max-w-full sm:ml-16 sm:max-w-[calc(100%-4rem)]"><span>Conhecer os atendimentos<span className="mt-1 block text-xs font-medium">Psicogenealogia e Cabalá · site · nova aba</span></span><ArrowUpRight aria-hidden="true" /></a>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  </>
);
