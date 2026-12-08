/** Engraving motifs a post can pick in its frontmatter (`motif:`), ADR-011 / ADR-013. */
export const MOTIFS = ['lock', 'chip', 'atom', 'press', 'globe', 'orbit', 'wire'] as const;
export type Motif = (typeof MOTIFS)[number];

/** Fallback when a post has no `motif`: guess from its first tag. */
export function motifForTag(tag = ''): Motif {
  if (/secur|privacy|crypto/i.test(tag)) return 'lock';
  if (/space|satellite|orbit/i.test(tag)) return 'orbit';
  if (/chip|hardware|semi|device/i.test(tag)) return 'chip';
  if (/science|quantum|physics|bio/i.test(tag)) return 'atom';
  if (/network|internet|telecom|cloud/i.test(tag)) return 'wire';
  if (/ai|model|agent|noonwire/i.test(tag)) return 'press';
  return 'globe';
}

export interface Plate {
  /** File in /public/engravings (see CREDITS.md there). */
  src: string;
  width: number;
  height: number;
  /** Point the slow drift zooms towards, as CSS object-position. */
  focus: string;
  /** Show the whole plate (diagram-like or tall images) instead of filling the frame. */
  contain?: boolean;
  credit: string;
}

/** One public-domain engraving per motif (ADR-013). Sources: public/engravings/CREDITS.md. */
export const PLATES: Record<Motif, Plate> = {
  press: { src: 'head-press.jpg', width: 862, height: 580, focus: '38% 45%', credit: "Printing press, Harper's Weekly, 1876" },
  chip: { src: 'head-chip.jpg', width: 720, height: 1002, focus: '50% 30%', credit: "Babbage's difference engine" },
  lock: { src: 'head-lock.jpg', width: 1000, height: 479, focus: '50% 50%', contain: true, credit: "Chubb's lock" },
  atom: { src: 'head-atom.jpg', width: 1000, height: 727, focus: '42% 40%', credit: 'Discovery of the Leyden jar' },
  orbit: { src: 'head-orbit.jpg', width: 760, height: 892, focus: '55% 30%', credit: 'The Buckingham telescope, 1869' },
  globe: { src: 'head-globe.jpg', width: 810, height: 1059, focus: '50% 40%', contain: true, credit: 'Armillary sphere' },
  wire: { src: 'head-wire.jpg', width: 1000, height: 721, focus: '50% 45%', credit: 'Siphon recorder, Encyclopaedia Britannica, 1911' },
};
