/** Engraving motifs a post can pick in its frontmatter (`motif:`), ADR-011. */
export const MOTIFS = ['lock', 'chip', 'atom', 'press', 'globe', 'orbit'] as const;
export type Motif = (typeof MOTIFS)[number];

/** Fallback when a post has no `motif`: guess from its first tag. */
export function motifForTag(tag = ''): Motif {
  if (/secur|privacy|crypto/i.test(tag)) return 'lock';
  if (/space|satellite|orbit/i.test(tag)) return 'orbit';
  if (/chip|hardware|semi|device/i.test(tag)) return 'chip';
  if (/science|quantum|physics|bio/i.test(tag)) return 'atom';
  if (/ai|model|agent|noonwire/i.test(tag)) return 'press';
  return 'globe';
}
