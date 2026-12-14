export const lizActions = ["navigate", "select_stage", "share", "copy_link", "open_menu", "close_menu"] as const;
export const lizPlacements = ["header", "hero", "pathways", "journey"] as const;
export const lizDestinationIds = [
  "menu",
  "caminhos",
  "jornada",
  "formacao-2027",
  "congresso-2027",
  "editora-liz",
  "atendimento-leticia",
  "aulas-abertas",
  "sala-de-visitas",
] as const;
export const lizStageIds = ["semente", "broto", "arvore", "floresta"] as const;

export type LizStageId = (typeof lizStageIds)[number];
export type LizActionDetail = {
  action: (typeof lizActions)[number];
  placement: (typeof lizPlacements)[number];
  destinationId: (typeof lizDestinationIds)[number];
  stage?: LizStageId;
};

/**
 * Integração local, sem servidor nem rastreador. Consumidores podem ouvir
 * `window.addEventListener("liz:action", ...)` e recebem apenas os campos
 * enumerados acima. Nunca inclua URL, query string ou dados pessoais.
 */
export const recordAction = (detail: LizActionDetail) => {
  window.dispatchEvent(new CustomEvent<LizActionDetail>("liz:action", { detail }));
};
