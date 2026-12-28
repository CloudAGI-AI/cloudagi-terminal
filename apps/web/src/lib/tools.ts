import data from "../../content/resources/tools.json";

export type Tool = {
  group: string;
  repo: string;
  name: string;
  what: string;
  good: string;
  stars: number;
  license: string | null;
  updated: string;
  archived: boolean;
};

export const tools: readonly Tool[] = data.tools;
export const checked: string = data.checked;

const LICENCES: Record<string, string> = {
  MIT: "MIT: free to use, also for business",
  "Apache-2.0": "Apache 2.0: free to use, also for business",
  "BSD-2-Clause": "BSD: free to use, also for business",
  "GPL-3.0": "GPL: free to use; share your code if you pass it on",
  "AGPL-3.0": "AGPL: free to use; extra rules if you offer it online",
};

/** Plain words for a licence. Not legal advice; unknown ones say so. */
export const licence = (id: string | null): string =>
  (id && LICENCES[id]) ?? "Own or mixed licence: read it before business use";

export const day = (iso: string): string =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

export const thousands = (n: number): string => `${Math.round(n / 1000)}k`;
