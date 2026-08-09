export type LongformSection = {
  id: string;
  title: string;
  html: string;
};

export type LongformImage = {
  file: string;
  src: string;
  alt: string;
  caption: string;
  description: string;
  prompt: string;
};

export type Longform = {
  slug: string;
  seoTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  longTails: string[];
  cover: LongformImage;
  inline: LongformImage;
  /** Insert the inline image after this section index. */
  inlineAfter: number;
  lead: string;
  sections: LongformSection[];
  faqs: { q: string; a: string }[];
  sources: { label: string; href: string }[];
  recommended: string[];
  disclaimer: string;
};