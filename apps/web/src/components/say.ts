import type { Claim } from "@/content/site";

/** Join claims into one run of text. */
export function say(...claims: readonly Claim[]): string {
  return claims.map((c) => c.text).join(" ");
}
