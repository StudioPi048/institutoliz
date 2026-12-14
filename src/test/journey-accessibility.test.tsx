import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { Journey } from "@/components/liz/Journey";
import { handleImageError } from "@/lib/image-fallback";
afterEach(cleanup);
describe("Jornada: navegação de quatro estados", () => {
  it("inicia na Semente e preserva os dois destinos", () => {
    const { getAllByRole, getByRole } = render(<Journey />);
    expect(getAllByRole("tab")).toHaveLength(4);
    expect(getByRole("tab", { name: /A Semente/ })).toHaveAttribute("aria-selected", "true");
    expect(Array.from(getByRole("tabpanel").querySelectorAll("a"), a => a.getAttribute("href"))).toEqual([
      "https://chat.whatsapp.com/J2xsMF9nqQTBKw1pc28uxG", "https://go.hotmart.com/Q104946299G?dp=1",
    ]);
  });
  it("percorre as quatro etapas com setas, Home e End sem perder links", () => {
    const { getAllByRole, getByRole } = render(<Journey />);
    const tabs = getAllByRole("tab");
    for (const [key, index] of [["ArrowRight", 1], ["ArrowRight", 2], ["End", 3], ["Home", 0], ["ArrowLeft", 3]] as const) {
      const selected = tabs.find(t => t.getAttribute("aria-selected") === "true");
      if (!selected) throw new Error("Aba ativa ausente");
      fireEvent.keyDown(selected, { key });
      expect(tabs[index]).toHaveFocus();
      expect(tabs[index]).toHaveAttribute("aria-selected", "true");
      expect(getByRole("tabpanel")).toHaveAttribute("id", tabs[index].getAttribute("aria-controls"));
      expect(getByRole("tabpanel").querySelectorAll("a")).toHaveLength(2);
      expect(tabs.filter(t => t.tabIndex === 0)).toHaveLength(1);
    }
  });
  it("preserva a rolagem vertical nas abas horizontais", () => {
    const { getByRole } = render(<Journey />);
    const tab = getByRole("tab", { name: /A Semente/ });
    for (const key of ["ArrowUp", "ArrowDown"]) {
      expect(fireEvent.keyDown(tab, { key })).toBe(true);
      expect(tab).toHaveAttribute("aria-selected", "true");
    }
  });
  it("mantém os oito hrefs e seus targets específicos", () => {
    const { getAllByRole, getByRole } = render(<Journey />);
    const expected = [
      ["https://chat.whatsapp.com/J2xsMF9nqQTBKw1pc28uxG", "https://go.hotmart.com/Q104946299G?dp=1"],
      ["https://presencialliz.lovable.app/", "https://docs.google.com/forms/d/e/1FAIpQLScEuGz_1-IFy9xq1CuHUY0-dwRq2csJrf-9Foh3I_DhQlB1-w/viewform"],
      ["https://psicogenealogializ.lovable.app/", "https://editoraliz.lovable.app/#guia"],
      ["https://formacaoliz2027.lovable.app/", "https://atendimentolkb.lovable.app"],
    ];
    getAllByRole("tab").forEach((tab, i) => {
      fireEvent.click(tab);
      const links = [...getByRole("tabpanel").querySelectorAll("a")];
      expect(links.map(a => a.getAttribute("href"))).toEqual(expected[i]);
      links.forEach((a, j) => expect(a.getAttribute("target")).toBe(i === 3 && j === 0 ? null : "_blank"));
    });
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
