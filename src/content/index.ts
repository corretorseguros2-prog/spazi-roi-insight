import { salaComercialParaInvestimento } from "./sala-comercial-para-investimento";
import { garantiaLocaticiaLocacaoComercial } from "./garantia-locaticia-locacao-comercial";
import type { Longform } from "./types";

export const LONGFORM: Record<string, Longform> = {
  [salaComercialParaInvestimento.slug]: salaComercialParaInvestimento,
  [garantiaLocaticiaLocacaoComercial.slug]: garantiaLocaticiaLocacaoComercial,
};

export function getLongform(slug: string): Longform | undefined {
  return LONGFORM[slug];
}

export type { Longform };