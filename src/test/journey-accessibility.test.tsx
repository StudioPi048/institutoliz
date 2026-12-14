import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import { Journey } from "@/components/liz/Journey";
import { handleImageError } from "@/lib/image-fallback";

beforeEach(() => window.history.replaceState({}, "", "/"));
afterEach(() => { cleanup(); vi.restoreAllMocks(); window.history.replaceState({}, "", "/"); });

describe("Jornada editorial compartilhável", () => {
  it("inicia na Semente, carrega uma imagem e separa oferta, site e comunidade", () => {
    const { getAllByRole, getByRole } = render(<Journey />);
    expect(getAllByRole("tab")).toHaveLength(4);
    expect(getByRole("tab", { name: "A Semente" })).toHaveAttribute("aria-selected", "true");
    expect(Array.from(getByRole("tabpanel").querySelectorAll("a"), (a) => a.getAttribute("href"))).toEqual([
      "https://chat.whatsapp.com/J2xsMF9nqQTBKw1pc28uxG",
      "https://go.hotmart.com/Q104946299G?dp=1",
      "https://mapadotesouroliz.lovable.app/",
    ]);
    expect(getByRole("tabpanel").querySelectorAll("img")).toHaveLength(1);
  });

  it("percorre as etapas com setas, Home e End, mantendo foco e fragmento", () => {
    const { getAllByRole, getByRole } = render(<Journey />);
    const tabs = getAllByRole("tab");
    for (const [key, index, slug] of [["ArrowRight", 1, "broto"], ["ArrowRight", 2, "arvore"], ["End", 3, "floresta"], ["Home", 0, "semente"], ["ArrowLeft", 3, "floresta"]] as const) {
      const selected = tabs.find((tab) => tab.getAttribute("aria-selected") === "true");
      if (!selected) throw new Error("Aba ativa ausente");
      fireEvent.keyDown(selected, { key });
      expect(tabs[index]).toHaveFocus();
      expect(tabs[index]).toHaveAttribute("aria-selected", "true");
      expect(getByRole("tabpanel")).toHaveAttribute("id", `journey-panel-${slug}`);
      expect(window.location.hash).toBe(`#jornada-${slug}`);
      expect(tabs.filter((tab) => tab.tabIndex === 0)).toHaveLength(1);
    }
  });

  it("retorna pelo histórico sem trocar os ids estáveis", async () => {
    const { getByRole } = render(<Journey />);
    fireEvent.click(getByRole("tab", { name: "O Broto" }));
    fireEvent.click(getByRole("tab", { name: "A Árvore" }));
    expect(window.location.hash).toBe("#jornada-arvore");
    act(() => window.history.back());
    await waitFor(() => expect(getByRole("tab", { name: "O Broto" })).toHaveAttribute("aria-selected", "true"));
    expect(window.location.hash).toBe("#jornada-broto");
    expect(getByRole("tabpanel")).toHaveAttribute("aria-labelledby", "journey-tab-broto");
  });

  it("abre uma etapa diretamente pelo fragmento", () => {
    window.history.replaceState({}, "", "/#jornada-floresta");
    const { getByRole } = render(<Journey />);
    expect(getByRole("tab", { name: "A Floresta" })).toHaveAttribute("aria-selected", "true");
    expect(getByRole("tabpanel").querySelectorAll("img")).toHaveLength(1);
  });

  it("volta de Broto para Semente no fragmento genérico da Jornada", async () => {
    window.history.replaceState({}, "", "/#jornada");
    const { getByRole } = render(<Journey />);
    fireEvent.click(getByRole("tab", { name: "O Broto" }));
    act(() => window.history.back());
    await waitFor(() => expect(getByRole("tab", { name: "A Semente" })).toHaveAttribute("aria-selected", "true"));
    expect(window.location.hash).toBe("#jornada");
  });

  it("remove os parâmetros apenas do link copiado da etapa", async () => {
    window.history.replaceState({}, "", "/?origem=visitante#jornada-broto");
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    const { getByRole, findByText } = render(<Journey />);
    fireEvent.click(getByRole("button", { name: "Compartilhar etapa" }));
    expect(await findByText("Link da etapa copiado.")).toBeInTheDocument();
    expect(writeText).toHaveBeenCalledWith("http://localhost:3000/#jornada-broto");
    expect(window.location.search).toBe("?origem=visitante");
  });

  it("remove os parâmetros apenas do compartilhamento nativo", async () => {
    window.history.replaceState({}, "", "/?origem=visitante#jornada-arvore");
    const share = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "share", { configurable: true, value: share });
    const { getByRole, findByText } = render(<Journey />);
    fireEvent.click(getByRole("button", { name: "Compartilhar etapa" }));
    expect(await findByText("Etapa compartilhada.")).toBeInTheDocument();
    expect(share).toHaveBeenCalledWith({ title: "A Árvore — Jornada Liz", url: "http://localhost:3000/#jornada-arvore" });
    expect(window.location.search).toBe("?origem=visitante");
    delete (navigator as Navigator & { share?: unknown }).share;
  });

  it("preserva a rolagem vertical nas abas horizontais", () => {
    const { getByRole } = render(<Journey />);
    const tab = getByRole("tab", { name: "A Semente" });
    for (const key of ["ArrowUp", "ArrowDown"]) {
      expect(fireEvent.keyDown(tab, { key })).toBe(true);
      expect(tab).toHaveAttribute("aria-selected", "true");
    }
  });

  it("mantém todos os hrefs e distingue São Paulo da rede LIZ Indica", () => {
    const { getAllByRole, getByRole } = render(<Journey />);
    const expected = [
      ["https://chat.whatsapp.com/J2xsMF9nqQTBKw1pc28uxG", "https://go.hotmart.com/Q104946299G?dp=1", "https://mapadotesouroliz.lovable.app/"],
      ["https://presencialliz.lovable.app/", "https://docs.google.com/forms/d/e/1FAIpQLScEuGz_1-IFy9xq1CuHUY0-dwRq2csJrf-9Foh3I_DhQlB1-w/viewform", "https://liz-indica.lovable.app/"],
      ["https://psicogenealogializ.lovable.app/", "https://editoraliz.lovable.app/#guia"],
      ["https://formacaoliz2027.lovable.app/", "https://atendimentolkb.lovable.app"],
    ];
    getAllByRole("tab").forEach((tab, index) => {
      fireEvent.click(tab);
      const links = [...getByRole("tabpanel").querySelectorAll("a")];
      expect(links.map((a) => a.getAttribute("href"))).toEqual(expected[index]);
      links.forEach((a, linkIndex) => expect(a.getAttribute("target")).toBe(index === 3 && linkIndex === 0 ? null : "_blank"));
    });
  });

  it("copia o link com confirmação e telemetria local sem URL", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    const listener = vi.fn();
    window.addEventListener("liz:action", listener);
    const { getByRole, findByText } = render(<Journey />);
    fireEvent.click(getByRole("tab", { name: "O Broto" }));
    fireEvent.click(getByRole("button", { name: "Compartilhar etapa" }));
    expect(await findByText("Link da etapa copiado.")).toBeInTheDocument();
    expect(writeText).toHaveBeenCalledWith("http://localhost:3000/#jornada-broto");
    const detail = listener.mock.calls.at(-1)?.[0].detail;
    expect(detail).toEqual({ action: "copy_link", placement: "journey", destinationId: "jornada", stage: "broto" });
    expect(JSON.stringify(detail)).not.toContain("http");
    window.removeEventListener("liz:action", listener);
  });
});

it("mantém as dimensões do logo quando a imagem falha", () => {
  const img = document.createElement("img");
  img.width = 44; img.height = 44;
  handleImageError({ currentTarget: img } as React.SyntheticEvent<HTMLImageElement>);
  expect(img.style.minHeight).toBe("");
  expect(img.width).toBe(44);
  expect(img.height).toBe(44);
});
