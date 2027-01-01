import content from "./financetracker.json?public";

export { content };

export const capabilities = new Map(
  content.features.flatMap(group => group.capabilities.map(item => [item.id, item] as const)),
);

export const screenshots = new Map(content.screenshots.map(shot => [shot.id, shot] as const));
