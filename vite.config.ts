// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { GLOSSARY_TERMS } from "./src/data/glossary";

const ARTICLE_SLUGS = [
  "galpao-logistico-investimento-renda",
  "avaliacao-imovel-comercial-quanto-vale",
  "holding-imobiliaria-tributacao-aluguel-comercial",
  "sala-medica-consultorio-investimento",
  "sala-comercial-para-investimento-roi-cap-rate-yield",
  "garantia-locaticia-locacao-comercial",
  "espacos-comerciais-1-2-porcento-ao-mes",
  "consultorio-medico-4200-liquidos-sp",
  "holding-patrimonial-lei-11196",
  "checklist-due-diligence-locacao",
  "case-4-boxes-esteticas-alphaville",
  "sala-medica-vs-cdb-comparativo",
  "clinica-odontologica-45m2-ipiranga",
  "reajuste-igpm-vs-ipca-locacao",
  "prevencao-inadimplencia-comercial",
  "rentabilidade-por-m2-tabela-2026",
  "case-holding-familia-4-imoveis",
  "loja-de-rua-vs-shopping-cap-rate",
  "analise-historico-inquilino-pj",
  "locacao-built-to-suit-guia",
  "case-3-consultorios-moema-roi",
] as const;

const CATEGORY_SLUGS = [
  "roi",
  "medicos",
  "holding",
  "due-diligence",
  "cases",
  "galpoes",
  "avaliacao",
] as const;

const MAX_PRERENDER_PAGES = 5000;
const STATIC_PATHS = [
  "/",
  "/glossary",
  ...CATEGORY_SLUGS.map((slug) => `/categoria/${slug}`),
  ...ARTICLE_SLUGS.map((slug) => `/artigo/${slug}`),
  ...GLOSSARY_TERMS.map((term) => `/glossary/what-is-${term.slug}`),
];

if (STATIC_PATHS.length > MAX_PRERENDER_PAGES) {
  throw new Error(`Prerender limit exceeded: ${STATIC_PATHS.length} pages`);
}

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    pages: STATIC_PATHS.map((path) => ({ path })),
    prerender: {
      enabled: true,
      autoStaticPathsDiscovery: false,
      crawlLinks: false,
      concurrency: 4,
    },
  },
});
