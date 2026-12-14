import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import Index from "@/pages/Index";

beforeEach(() => window.history.replaceState({}, "", "/"));
afterEach(() => { cleanup(); vi.restoreAllMocks(); window.history.replaceState({}, "", "/"); });

describe("Fluxos da abertura editorial", () => {
  it("leva o CTA principal às escolhas imediatamente após a abertura", () => {
    const { getByRole, container } = render(<Index />);
    const cta = getByRole("link", { name: "Encontrar meu caminho" });
    expect(cta).toHaveAttribute("href", "#caminhos");
    const top = container.querySelector("#top");
    const choices = container.querySelector("#caminhos");
    const journey = container.querySelector("#jornada");
    if (!top || !choices || !journey) throw new Error("Blocos da abertura ausentes");
    expect(top.compareDocumentPosition(choices) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(choices.compareDocumentPosition(journey) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("oferece Editora, Formação, Congresso, Atendimento e aulas nos atalhos", () => {
    const { container } = render(<Index />);
    const choices = container.querySelector("#caminhos");
    expect(choices?.querySelector('a[href="https://editoraliz.lovable.app/#catalogo"]')).not.toBeNull();
    expect(choices?.querySelector('a[href="#formacao-2027"]')).not.toBeNull();
    expect(choices?.querySelector('a[href="#congresso-2027"]')).not.toBeNull();
    expect(choices?.querySelector('a[href^="https://wa.me/5548996299166"]')).toHaveAttribute("target", "_blank");
    expect(choices?.querySelector('a[href^="https://youtube.com/"]')).toHaveAttribute("target", "_blank");
  });

  it("tem skip link e expansão nativa da biografia", () => {
    const { getByRole, container } = render(<Index />);
    expect(getByRole("link", { name: "Pular para o conteúdo principal" })).toHaveAttribute("href", "#main");
    expect(container.querySelector("main#main")).toHaveAttribute("tabindex", "-1");
    const summary = container.querySelector("#bio details summary");
    expect(summary).toHaveTextContent("Ler trajetória completa");
    expect(container.querySelector("#bio details")?.textContent).toContain("Autora de 12 obras");
  });

  it("abre o menu, fecha pelo botão e restaura o foco", async () => {
    const { getByRole, queryByRole } = render(<Index />);
    const trigger = getByRole("button", { name: "Abrir menu" });
    fireEvent.click(trigger);
    expect(getByRole("dialog", { name: "Navegação" })).toBeInTheDocument();
    fireEvent.click(getByRole("button", { name: "Fechar menu" }));
    await waitFor(() => expect(queryByRole("dialog")).not.toBeInTheDocument());
    expect(trigger).toHaveFocus();
  });

  it("fecha o menu com Escape sem vazar foco para a página", async () => {
    const { getByRole, queryByRole } = render(<Index />);
    const trigger = getByRole("button", { name: "Abrir menu" });
    fireEvent.click(trigger);
    const dialog = getByRole("dialog", { name: "Navegação" });
    fireEvent.keyDown(dialog, { key: "Escape" });
    await waitFor(() => expect(queryByRole("dialog")).not.toBeInTheDocument());
    expect(trigger).toHaveFocus();
  });

  it("oferece Editora e Atendimento no menu e índice acionável dos três grupos", () => {
    const { getByRole, container } = render(<Index />);
    expect(container.querySelector(".liz-mobile-formation")).toHaveTextContent("Formação 2027");
    expect(container.querySelector(".liz-mobile-formation")).toHaveAttribute("aria-label", "Formação 2027 em Psicogenealogia");
    fireEvent.click(getByRole("button", { name: "Abrir menu" }));
    const menu = getByRole("navigation", { name: "Menu móvel" });
    expect(menu.querySelector('a[href="https://editoraliz.lovable.app/#catalogo"]')).toHaveTextContent("Editora Liz");
    expect(menu.querySelector('a[href="#outros-caminhos"]')).toHaveTextContent("Atendimento");
    const index = container.querySelector(".liz-directory-index");
    expect(index?.querySelectorAll("a")).toHaveLength(3);
    index?.querySelectorAll("a").forEach((link) => expect(container.querySelector(link.getAttribute("href")!)).not.toBeNull());
  });

  it("emite apenas payload enumerado no CTA principal", () => {
    const listener = vi.fn();
    window.addEventListener("liz:action", listener);
    const { getByRole } = render(<Index />);
    fireEvent.click(getByRole("link", { name: "Encontrar meu caminho" }));
    const detail = listener.mock.calls[0][0].detail;
    expect(detail).toEqual({ action: "navigate", placement: "hero", destinationId: "caminhos" });
    expect(Object.keys(detail)).toEqual(["action", "placement", "destinationId"]);
    window.removeEventListener("liz:action", listener);
  });

  it("mantém todos os destinos externos anteriores alcançáveis", () => {
    const { container, getAllByRole } = render(<Index />);
    const hrefs = new Set<string>();
    const collectLinks = () => container.querySelectorAll("a[href]").forEach((a) => hrefs.add(a.getAttribute("href") ?? ""));
    collectLinks();
    getAllByRole("tab").forEach((tab) => { fireEvent.click(tab); collectLinks(); });
    const expected = [
      "https://go.hotmart.com/X106406130U?dp=1",
      "https://hotmart.com/pt-br/marketplace/produtos/clube-do-livro-de-psicogenealogia-com-leticia-kuchockowolec-baccin/H101221528D",
      "https://hotmart.com/pt-br/marketplace/produtos/psicogenealogia-basica/O97660733Q",
      "https://hotmart.com/pt-br/marketplace/produtos/estudo-de-psicogenealogia-sobre-o-livro-meus-antepassados-de-anne-ancelin-schutzenberger/P103026810V",
      "https://hotmart.com/pt-br/marketplace/produtos/leitura-do-livro-salir-del-duelo-de-anne-ancelin-schutzenberger/L104618768X",
      "https://chat.whatsapp.com/J2xsMF9nqQTBKw1pc28uxG",
      "https://www.instagram.com/psicogenealogia.liz",
      "mailto:gestao@iliz.com.br",
      "https://youtube.com/@psicogenealogializ?si=hz8qqaD2TmOb_Q4n",
      "https://www.youtube.com/@PsicogenealogiaLiz",
      "https://www.youtube.com/channel/UCmNEX5iTolD3ZSCufuSBBvQ",
      "https://go.hotmart.com/Q104946299G?dp=1",
      "https://presencialliz.lovable.app/",
      "https://docs.google.com/forms/d/e/1FAIpQLScEuGz_1-IFy9xq1CuHUY0-dwRq2csJrf-9Foh3I_DhQlB1-w/viewform",
      "https://editoraliz.lovable.app/#guia",
      "https://editoraliz.lovable.app/#catalogo",
      "https://atendimentolkb.lovable.app",
      "https://formacaoliz2027.lovable.app/",
      "https://lizformacao2027online.lovable.app/",
      "https://formacaoliz2027.lovable.app/portugal",
      "https://congresso-entrelacos-2027.lovable.app/",
      "https://liz-indica.lovable.app/",
      "https://psicogenealogializ.lovable.app/",
      "https://mapadotesouroliz.lovable.app/",
      "https://hotmart.com/club/instituto-liz",
      "https://wa.me/5548996299166?text=Quero%20agendar%20atendimento%20com%20Let%C3%ADcia%20Baccin",
      "https://wa.me/5548996299166?text=Gostaria%20de%20informa%C3%A7%C3%B5es%20para%20contratar%20Let%C3%ADcia%20Baccin%20para%20palestra%20em%20evento%20corporativo",
      "https://wa.me/5548991618458?text=Quero%20receber%20a%20agenda%20atualizada%20de%20cursos%2C%20palestras%20e%20eventos%20e%20informa%C3%A7%C3%B5es%20para%20inscri%C3%A7%C3%A3o%20no%20pr%C3%B3ximo%20congresso",
    ];
    for (const url of expected) expect(hrefs.has(url), url).toBe(true);
    const messages = [
      "Quero conhecer o curso Psicogenealogia para Todos e confirmar a carga horária.",
      "Quero informações sobre o curso Monte sua Árvore Comigo e sua carga horária.",
      "Quero adquirir o estudo de Psicogenealogia sobre o livro Segredos Familiares, de Diana Paris.",
      "Quero começar pelo pré-requisito Psicogenealogia para Todos para depois cursar Cabalá aplicada à Psicogenealogia.",
      "Olá, Anapaula. Quero informações sobre o Instituto LIZ.",
    ];
    for (const message of messages) expect(hrefs.has(`https://wa.me/5544991318081?text=${encodeURIComponent(message)}`), message).toBe(true);
  });

  it("preserva as condições comerciais e datas confirmadas", () => {
    const { container } = render(<Index />);
    const text = container.textContent ?? "";
    for (const content of [
      "22 a 24 de outubro de 2027",
      "Encontros semanais ao vivo, às quartas-feiras, das 8h às 9h.",
      "O lançamento já está disponível.",
      "Requer Psicogenealogia para Todos",
      "Leitura finalizada · solicite disponibilidade",
      "Aulas gravadas + encontros ao vivo",
    ]) expect(text).toContain(content);
  });
});
