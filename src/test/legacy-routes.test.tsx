import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, renderHook, screen, waitFor } from "@testing-library/react";
import App from "@/App";
import { useHashScroll } from "@/hooks/use-hash-scroll";

const scrollIntoView = vi.fn();

beforeEach(() => {
  window.history.replaceState({}, "", "/");
  scrollIntoView.mockClear();
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
    callback(0);
    return 1;
  });
  vi.stubGlobal("cancelAnimationFrame", vi.fn());
  Object.defineProperty(Element.prototype, "scrollIntoView", { configurable: true, value: scrollIntoView });
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  delete Element.prototype.scrollIntoView;
  window.history.replaceState({}, "", "/");
});

describe("Rotas legadas", () => {
  it.each(["/psicogenealogia", "/psicogenealogia/"])("encaminha %s para o diretório da home", async (path) => {
    window.history.replaceState({}, "", path);
    render(<App />);
    await waitFor(() => expect(window.location.pathname + window.location.hash).toBe("/#ecossistema"));
    expect(screen.getByRole("heading", { name: "Sites do LIZ" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Sites do LIZ" })).toHaveFocus();
    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: "instant", block: "start" });
  });

  it.each(["/nao-existe", "/psicogenealogia/outro", "/editora-liz/outro"])("preserva o 404 em %s", (path) => {
    window.history.replaceState({}, "", path);
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => undefined);
    render(<App />);
    expect(screen.getByRole("heading", { name: "404" })).toBeInTheDocument();
    expect(window.location.pathname).toBe(path);
    expect(consoleError).toHaveBeenCalled();
  });
});

describe("Rolagem compartilhada de âncoras", () => {
  it.each([{ ctrlKey: true }, { metaKey: true }, { shiftKey: true }, { altKey: true }, { button: 1 }])("preserva clique modificado %j", (modifier) => {
    const section = document.createElement("section"); section.id = "ecossistema";
    const link = document.createElement("a"); link.href = "#ecossistema"; section.append(link); document.body.append(section);
    window.history.replaceState({}, "", "/#ecossistema"); renderHook(useHashScroll); scrollIntoView.mockClear();
    fireEvent.click(link, modifier);
    expect(scrollIntoView).not.toHaveBeenCalled(); section.remove();
  });
  it("cancela foco pendente depois de interação de teclado", () => {
    let pending: FrameRequestCallback;
    vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => { pending = callback; return 1; });
    const section = document.createElement("section"); section.id = "ecossistema"; document.body.append(section);
    window.history.replaceState({}, "", "/#ecossistema"); renderHook(useHashScroll);
    fireEvent.keyDown(document, { key: "Tab" }); act(() => pending(0));
    expect(scrollIntoView).not.toHaveBeenCalled(); expect(section).not.toHaveFocus(); section.remove();
  });

  it.each(["ecossistema", "formacao-2027"])("encontra #%s depois da montagem", (id) => {
    const section = document.createElement("section");
    section.id = id;
    document.body.append(section);
    window.history.replaceState({}, "", "/#" + id);
    renderHook(useHashScroll);
    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: "instant", block: "start" });
    section.remove();
  });

  it("refaz a rolagem ao retornar de uma página externa", () => {
    const section = document.createElement("section");
    section.id = "ecossistema";
    document.body.append(section);
    window.history.replaceState({}, "", "/#ecossistema");
    renderHook(useHashScroll);
    scrollIntoView.mockClear();
    act(() => window.dispatchEvent(new Event("pageshow")));
    expect(scrollIntoView).toHaveBeenCalledOnce();
    section.remove();
  });

  it("não interfere em uma âncora desconhecida", () => {
    window.history.replaceState({}, "", "/#nao-existe");
    renderHook(useHashScroll);
    expect(scrollIntoView).not.toHaveBeenCalled();
  });
});