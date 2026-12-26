import { salaComercialParaInvestimento } from "./sala-comercial-para-investimento";
import { garantiaLocaticiaLocacaoComercial } from "./garantia-locaticia-locacao-comercial";
import { holdingImobiliariaTributacaoAluguelComercial } from "./holding-imobiliaria-tributacao-aluguel-comercial";
import { salaMedicaConsultorioInvestimento } from "./sala-medica-consultorio-investimento";
import { galpaoLogisticoInvestimentoRenda } from "./galpao-logistico-investimento-renda";
import { avaliacaoImovelComercialQuantoVale } from "./avaliacao-imovel-comercial-quanto-vale";
import type { Longform } from "./types";

export const LONGFORM: Record<string, Longform> = {
  [salaComercialParaInvestimento.slug]: salaComercialParaInvestimento,
  [garantiaLocaticiaLocacaoComercial.slug]: garantiaLocaticiaLocacaoComercial,
  [holdingImobiliariaTributacaoAluguelComercial.slug]: holdingImobiliariaTributacaoAluguelComercial,
  [salaMedicaConsultorioInvestimento.slug]: salaMedicaConsultorioInvestimento,
  [galpaoLogisticoInvestimentoRenda.slug]: galpaoLogisticoInvestimentoRenda,
  [avaliacaoImovelComercialQuantoVale.slug]: avaliacaoImovelComercialQuantoVale,
};

export function getLongform(slug: string): Longform | undefined {
  return LONGFORM[slug];
}

export type { Longform };
