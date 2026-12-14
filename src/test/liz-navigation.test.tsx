import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render } from "@testing-library/react";
import Index from "@/pages/Index";
import { formation2027, publicDirectory } from "@/lib/liz-destinations";

vi.mock("@/hooks/use-reveal", () => ({ useReveal: () => undefined }));
afterEach(cleanup);

describe("Formação 2027 e destinos públicos", () => {
  it("apresenta a formação antes dos demais destaques", () => {
    const { container } = render(<Index />);
    const formation = container.querySelector("#formacao-2027");
    const congress = container.querySelector("#congresso-2027");
    expect(formation).not.toBeNull();
    expect(congress).not.toBeNull();
    if (!formation || !congress) throw new Error("Seções ausentes");
    expect(formation.compareDocumentPosition(congress) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it.each([
    "https://formacaoliz2027.lovable.app/",
    "https://lizformacao2027online.lovable.app/",
    "https://formacaoliz2027.lovable.app/portugal",
  ])("leva o caminho de formação para %s na mesma aba", (url) => {
    const { container } = render(<Index />);
    const link = container.querySelector(`#formacao-2027 a[href="${url}"]`);
    expect(link).not.toBeNull();
    expect(link).not.toHaveAttribute("target", "_blank");
  });

  it("oferece ambas as âncoras no cabeçalho e rodapé", () => {
    const { container } = render(<Index />);
    for (const area of ["header", "footer"]) {
      for (const anchor of ["#formacao-2027", "#ecossistema"]) {
        expect(container.querySelector(`${area} a[href="${anchor}"]`)).not.toBeNull();
      }
    }
  });

  it("preserva as âncoras antigas e conecta o diretório aos cursos", () => {
    const { container } = render(<Index />);
    for (const id of ["top", "bio", "jornada", "ecossistema", "congresso-2027", "cursos"]) {
      expect(container.querySelector(`#${id}`)).not.toBeNull();
    }
    expect(container.querySelector('#ecossistema a[href="#cursos"]')).not.toBeNull();
  });

  it("mantém a ordem e os destinos exatos do diretório", () => {
    const { container } = render(<Index />);
    expect(Array.from(container.querySelectorAll("#ecossistema a"), (a) => a.getAttribute("href"))).toEqual([
      "#formacao-2027", "#cursos", "https://hotmart.com/club/instituto-liz",
      "https://editoraliz.lovable.app/#catalogo", "https://congresso-entrelacos-2027.lovable.app/",
      "https://liz-indica.lovable.app/",
      "https://wa.me/5548996299166?text=Quero%20agendar%20atendimento%20com%20Let%C3%ADcia%20Baccin",
      "https://psicogenealogializ.lovable.app/", "https://mapadotesouroliz.lovable.app/",
    ]);
  });

  it("abre sites na mesma aba e preserva o WhatsApp em nova aba", () => {
    const { container } = render(<Index />);
    for (const link of container.querySelectorAll("#ecossistema a")) {
      if (link.getAttribute("href")?.startsWith("https://wa.me/")) {
        expect(link).toHaveAttribute("target", "_blank");
        expect(link).toHaveAttribute("rel", "noopener noreferrer");
      } else {
        expect(link).not.toHaveAttribute("target", "_blank");
      }
    }
    expect(publicDirectory).toHaveLength(3);
  });

  it("atualiza o acesso à formação também na última etapa da jornada", () => {
    const { container, getByRole } = render(<Index />);
    fireEvent.click(getByRole("button", { name: /A Floresta/ }));
    expect(container.querySelector(`#jornada a[href="${formation2027.information}"]`)).not.toBeNull();
    expect(container.querySelector('a[href*="formacaopsico.lovable.app"]')).toBeNull();
    expect(container.querySelector('a[href*="hubliz.lovable.app"]')).toBeNull();
  });

  it("mantém os outros cursos e contatos", () => {
    const { container } = render(<Index />);
    for (const url of [
      "https://hotmart.com/pt-br/marketplace/produtos/psicogenealogia-basica/O97660733Q",
      "https://chat.whatsapp.com/J2xsMF9nqQTBKw1pc28uxG",
      "https://www.instagram.com/psicogenealogia.liz",
      "mailto:gestao@iliz.com.br",
    ]) {
      expect(container.querySelector(`a[href="${url}"]`)).not.toBeNull();
    }
    expect(container.querySelectorAll('#cursos a[href^="https://wa.me/5544991318081"]')).toHaveLength(2);
  });

  it("substitui o congresso antigo pelo destino oficial de 2027", () => {
    const { container, getByRole } = render(<Index />);
    expect(getByRole("link", { name: "Conhecer o Congresso 2027" })).toHaveAttribute("href", "https://congresso-entrelacos-2027.lovable.app/");
    expect(container.querySelector("#congresso-2026")).toBeNull();
    expect(container.querySelector('a[href*="congressoiii"]')).toBeNull();
    expect(container.textContent).not.toMatch(/Tempus|Congresso III|novembro de 2026/i);
    expect(container.querySelector('img[src*="congresso-tempus"]')).toBeNull();
  });
});