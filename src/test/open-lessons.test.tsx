import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { YoutubeBanner } from "@/components/liz/YoutubeBanner";
import { Hero } from "@/components/liz/Hero";

afterEach(cleanup);

describe("Aulas oficiais e mídia autorizada", () => {
  it("abre cada aula no destino oficial sem iniciar um player ou preconnect", () => {
    const { getByRole, container } = render(<YoutubeBanner />);
    for (const [id, title, duration] of [
      ["KZyH64GcCgM", "Como funciona a PSICOGENEALOGIA?", "28:50"],
      ["S7FW0j7vXC8", "Decifrando os Padrões da Sua Família", "1:52:01"],
      ["5ni2KzW42xU", "ÁRVORE SENSITIVA - ACESSANDO A MEMÓRIA DOS NOSSOS ANTEPASSADOS", "59:19"],
    ]) {
      const link = getByRole("link", { name: `${title} — ${duration} — Abrir no YouTube, nova aba` });
      expect(link).toHaveAttribute("href", `https://www.youtube.com/watch?v=${id}`);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
    expect(container.querySelector("iframe")).toBeNull();
    expect(container.querySelector('link[rel="preconnect"]')).toBeNull();
  });

  it("retenta hqdefault somente uma vez e preserva espaço e alternativa se ambos falharem", () => {
    const { getByRole } = render(<YoutubeBanner />);
    const image = getByRole("img", { name: "Miniatura oficial: Como funciona a PSICOGENEALOGIA?" });
    fireEvent.error(image);
    expect(image).toHaveAttribute("src", "https://i.ytimg.com/vi/KZyH64GcCgM/hqdefault.jpg");
    fireEvent.error(image);
    expect(image).toHaveAttribute("data-fallback", "true");
    expect(image).toHaveAttribute("width", "1280");
    expect(image).toHaveAttribute("height", "720");
    expect(image).toHaveAttribute("alt", "Miniatura oficial: Como funciona a PSICOGENEALOGIA?");
  });

  it("prioriza o retrato Mahatma com duas fontes permanentes e fallback", () => {
    const { getByRole } = render(<Hero />);
    const image = getByRole("img", { name: "Letícia Kuchockowolec Baccin, fundadora do Instituto Liz" });
    expect(image).toHaveAttribute("loading", "eager");
    expect(image).toHaveAttribute("fetchpriority", "high");
    expect(image.getAttribute("srcset")).toMatch(/\/__l5e\/assets-v1\/.*800\.webp 800w, \/__l5e\/assets-v1\/.*1680\.webp 1680w/);
    fireEvent.error(image);
    expect(image).toHaveAttribute("data-fallback", "true");
    expect(image).not.toHaveAttribute("srcset");
  });
});