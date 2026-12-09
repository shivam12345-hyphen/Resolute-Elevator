import type { CSSProperties } from 'react';

/** React inline style that also accepts CSS custom properties, e.g. { '--d': '80ms' }. */
export type CSSVars = CSSProperties & { [name: `--${string}`]: string | number | undefined };

// Shapes of the content in /content (pages scraped from the original site) and the page sections built from it.

export type Kind = 'page' | 'post' | 'project' | 'archive';

/** One line of content/index.json. */
export interface IndexItem {
  path: string;
  kind: Kind;
  title: string;
  date: string;
  img: string;
  excerpt: string;
  /** Set on a page that repeats another one: it stays reachable but is left out of listings and points search engines at the original. */
  dupOf?: string;
}

export interface ImgBlock { t: 'img'; src: string; alt: string; w: number; h: number; href: string }
export interface CardBlock { t: 'card'; img: string; alt: string; title: string; text: string; href: string; hl?: number }
export interface GalleryImg { src: string; alt: string; cap?: string }
export interface FormField {
  label: string;
  type: string;
  required?: boolean;
  parts?: string[];
  options?: string[];
}
export interface TableCell { th?: boolean; h: string }

export type ContentBlock =
  | { t: 'h'; l: number; h: string; sl?: number }
  | { t: 'p'; h: string; ctr?: boolean }
  | { t: 'q'; h: string }
  | { t: 'hr' }
  | { t: 'ul'; items: string[] }
  | { t: 'ol'; items: string[] }
  | { t: 'btn'; text: string; href: string }
  | ImgBlock
  | CardBlock
  | { t: 'gallery'; imgs: GalleryImg[] }
  | { t: 'embed'; src: string; title: string }
  | { t: 'video'; src: string }
  | { t: 'form'; fields: FormField[]; submit: string; title?: string }
  | { t: 'table'; rows: TableCell[][] }
  | { t: 'acc'; items: { q: string; a: ContentBlock[] }[] };

/** A "01." heading followed by a card, merged into one step (see lib/layout.ts). */
export interface StepBlock { t: 'step'; n: string; card: CardBlock }
export type Block = ContentBlock | StepBlock;

/** A run of neighbouring blocks of the same kind, laid out as one row or grid (see components/Blocks.tsx). */
export type Group =
  | { t: 'cards'; items: CardBlock[] }
  | { t: 'btns'; items: Extract<ContentBlock, { t: 'btn' }>[] }
  | { t: 'imgs'; items: ImgBlock[] }
  | { t: 'steps'; items: StepBlock[] };

/** content/pages/<path>.json */
export interface PageRecord extends IndexItem {
  blocks: ContentBlock[];
}

/** A page section produced by sectionize(). */
export interface Section {
  title: Extract<Block, { t: 'h' }> | null;
  eyebrow: string | null;
  body: Block[];
  cta?: boolean;
  id?: string;
}
