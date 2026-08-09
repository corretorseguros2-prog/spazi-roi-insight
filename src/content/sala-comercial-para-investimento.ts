import cover from "@/assets/art-sala-comercial-cover.jpg";
import inline from "@/assets/art-sala-comercial-inline.jpg";
import type { Longform } from "./types";

export const salaComercialParaInvestimento: Longform = {
  slug: "sala-comercial-para-investimento-roi-cap-rate-yield",
  seoTitle:
    "Sala Comercial para Investimento: Como Calcular ROI, Cap Rate e Yield Antes de Comprar",
  metaDescription:
    "Guia completo para avaliar sala comercial para investimento: cálculo de ROI, cap rate, yield líquido, vacância, custos reais e simulações passo a passo.",
  primaryKeyword: "sala comercial para investimento",
  secondaryKeywords: [
    "rentabilidade de sala comercial",
    "ROI de imóvel comercial",
    "cap rate de imóvel comercial",
    "yield imobiliário",
    "imóvel comercial para renda",
    "avaliação de imóvel comercial",
    "compra de sala comercial",
    "imóveis comerciais de alto rendimento",
    "investimento em imóveis para renda",
    "sala médica para investimento",
  ],
  longTails: [
    "quanto rende uma sala comercial alugada",
    "vale a pena comprar sala comercial para alugar",
    "como calcular o cap rate de uma sala comercial",
    "qual a rentabilidade de sala comercial em São Paulo",
    "quanto custa manter uma sala comercial vazia",
    "sala comercial ou fundo imobiliário: o que rende mais",
    "como avaliar uma sala comercial antes de comprar",
    "melhor metragem de sala comercial para investir",
    "sala comercial para investimento em prédio médico",
    "diferença entre ROI, cap rate e yield imobiliário",
  ],
  cover: {
    file: "art-sala-comercial-cover.jpg",
    src: cover,
    alt: "Sala comercial vazia com fachada de vidro e vista para a cidade, pronta para locação",
    caption:
      "Salas corporativas de laje limpa concentram parte relevante da demanda de locação empresarial nas grandes capitais.",
    description:
      "Fotografia editorial de uma sala comercial desocupada em edifício corporativo, com piso polido, pé-direito alto e luz natural de fim de tarde.",
    prompt:
      "Ultra-realistic cinematic editorial photograph of a bright empty modern commercial office suite in a São Paulo corporate building, floor-to-ceiling glass with city skyline, polished concrete floors, warm late-afternoon light, premium financial magazine aesthetic, no text, no people",
  },
  inline: {
    file: "art-sala-comercial-inline.jpg",
    src: inline,
    alt: "Mesa de análise com planilha de rentabilidade, calculadora e planta de sala comercial",
    caption:
      "A conta que decide a compra não está no anúncio: está na planilha de receita líquida, vacância e custos recorrentes.",
    description:
      "Close editorial de uma mesa de trabalho com planilha impressa de fluxo de caixa, calculadora, planta baixa e caneta, sob luz natural difusa.",
    prompt:
      "Ultra-realistic cinematic photo of an investor's desk with printed spreadsheet of rental yield calculations, calculator, architectural floor plan of a commercial suite, warm directional window light, premium financial magazine editorial style, no people",
  },
  inlineAfter: 4,
  lead:
    "Comprar uma sala comercial para investimento parece simples: encontra-se o imóvel, divide-se o aluguel pelo preço e chega-se a um percentual. É exatamente essa conta de guardanapo que produz a maior parte das frustrações do mercado. Entre o número do anúncio e o dinheiro que efetivamente entra na conta do investidor existem vacância, IPTU, condomínio de área vaga, taxa de administração, reformas de readequação, comissões de locação, imposto de renda e um custo de oportunidade que muda a cada reunião do Copom. Este guia mostra, passo a passo e com fórmulas abertas, como avaliar rentabilidade de sala comercial de forma profissional — separando ROI, cap rate, yield e valorização, e testando as premissas antes da assinatura.",
  sections: [
    {
      id: "por-que-comercial",
      title: "Por que investidores migram do residencial para o imóvel comercial para renda",
      html: `
<p>O imóvel comercial para renda opera com uma lógica distinta da residencial. No residencial, o preço é puxado por comparáveis: quanto vale o apartamento do vizinho. No comercial, o preço é puxado por renda: quanto o espaço é capaz de gerar de aluguel contratado, com que qualidade de inquilino e por quanto tempo. Essa diferença muda tudo — inclusive a forma de negociar.</p>
<p>Três características tornam o segmento atraente para quem busca fluxo de caixa recorrente:</p>
<ul>
<li><strong>Contratos mais longos e customizáveis.</strong> A Lei nº 8.245/1991 (Lei do Inquilinato) dá às partes ampla liberdade para negociar prazo, reajuste, benfeitorias e garantias em locação não residencial, algo bem mais restrito no residencial.</li>
<li><strong>Repasse de custos.</strong> É prática consolidada que o locatário arque com IPTU, condomínio ordinário e consumo, o que reduz o "vazamento" entre aluguel bruto e receita líquida quando o imóvel está ocupado.</li>
<li><strong>Inquilino com CNPJ e histórico verificável.</strong> Balanço, certidões, tempo de operação e faturamento permitem uma análise de crédito muito mais objetiva do que a de uma família.</li>
</ul>
<p>Em contrapartida, o comercial cobra um preço: <strong>vacância</strong>. Uma sala corporativa desocupada não gera zero — gera prejuízo, porque condomínio e IPTU passam a ser do proprietário. Todo o exercício de avaliação que segue existe para responder a uma única pergunta: quanto sobra depois que os meses vazios são pagos?</p>
<div class="callout"><strong>Ponto de partida honesto:</strong> nenhum imóvel comercial tem retorno garantido. Cap rate e yield são resultados de premissas — mudam quando muda o aluguel de mercado, a taxa de juros, a ocupação do submercado ou a qualidade do inquilino.</div>
`,
    },
    {
      id: "roi-cap-rate-yield",
      title: "ROI, cap rate, yield e valorização: quatro números que não são sinônimos",
      html: `
<p>Boa parte dos erros de decisão nasce de confundir métricas. Cada uma responde a uma pergunta diferente, e usar a errada distorce a comparação entre oportunidades.</p>
<h3>Cap rate (taxa de capitalização)</h3>
<p>É a receita operacional líquida anual dividida pelo valor do imóvel, sem considerar financiamento e sem considerar imposto de renda do investidor. Serve para comparar ativos entre si e para estimar valor a partir da renda:</p>
<p><code>Cap rate = NOI anual ÷ valor do imóvel</code> &nbsp;&nbsp;|&nbsp;&nbsp; <code>Valor estimado = NOI anual ÷ cap rate de mercado</code></p>
<p>O cap rate é a métrica que avaliadores e bancos falam. É também a que explica por que um mesmo aluguel vale mais em uma região de baixo risco: quanto menor o risco percebido, menor o cap rate exigido, maior o preço.</p>
<h3>Yield (rendimento)</h3>
<p>Em português de mercado, "yield" costuma se referir ao rendimento sobre o capital, geralmente expresso ao mês ou ao ano. O <em>yield bruto</em> usa o aluguel cheio; o <em>yield líquido</em> usa a receita depois das despesas recorrentes. A distância entre os dois é onde mora a decepção — e ela raramente é pequena.</p>
<h3>ROI (retorno sobre o investimento)</h3>
<p>O ROI considera o capital efetivamente desembolsado, incluindo custos de aquisição (ITBI, escritura, registro, corretagem) e eventuais reformas. É o número mais próximo da realidade do bolso do investidor e o único que faz sentido comparar com um CDB ou um fundo imobiliário.</p>
<h3>Valorização e retorno total</h3>
<p>Valorização é ganho de capital, só se realiza na venda e depende do cap rate de saída. <strong>Retorno total = renda + valorização</strong>. Um imóvel com yield modesto e forte valorização pode superar um imóvel de yield alto em região estagnada — e o inverso também é verdadeiro.</p>
<table>
<thead><tr><th>Métrica</th><th>Responde a</th><th>Inclui despesas?</th><th>Inclui IR?</th></tr></thead>
<tbody>
<tr><td>Cap rate</td><td>Quanto o ativo rende, independentemente de quem compra</td><td>Sim (operacionais)</td><td>Não</td></tr>
<tr><td>Yield bruto</td><td>Quanto o aluguel representa do preço</td><td>Não</td><td>Não</td></tr>
<tr><td>Yield líquido</td><td>Quanto sobra da operação no ano</td><td>Sim</td><td>Depende do cálculo</td></tr>
<tr><td>ROI</td><td>Quanto rende o capital que saiu do seu bolso</td><td>Sim</td><td>Sim, quando bem-feito</td></tr>
</tbody>
</table>
`,
    },
    {
      id: "calculo-passo-a-passo",
      title: "Como calcular a rentabilidade de uma sala comercial passo a passo",
      html: `
<p>A sequência abaixo é a mesma usada em análises institucionais, simplificada para uma unidade isolada. Ela transforma o anúncio em fluxo de caixa.</p>
<h3>1. Receita potencial bruta</h3>
<p>Aluguel mensal de mercado × 12. Atenção: aluguel <em>de mercado</em>, não o aluguel pedido pelo vendedor. Se o contrato vigente está acima do praticado no andar ao lado, a renda não é sustentável na renovação.</p>
<h3>2. Perda por vacância e inadimplência</h3>
<p>Aplique um percentual sobre a receita potencial. Em salas corporativas de menor metragem, trabalhar com 8% a 12% ao ano é conservador e realista; em imóveis com contrato longo e inquilino sólido, o número cai. Essa é uma premissa, não um dado.</p>
<h3>3. Despesas do proprietário</h3>
<ul>
<li>Taxa de administração imobiliária (usualmente 8% a 10% do aluguel);</li>
<li>Condomínio e IPTU nos meses vagos;</li>
<li>Seguro do imóvel e manutenção predial de responsabilidade do locador;</li>
<li>Provisão de CAPEX: pintura, climatização, readequação de layout entre inquilinos;</li>
<li>Comissão de nova locação (praxe: um aluguel a cada novo contrato).</li>
</ul>
<h3>4. NOI — receita operacional líquida</h3>
<p><code>NOI = receita efetiva − despesas operacionais</code>. O NOI ignora financiamento e imposto de renda de propósito: ele mede o ativo, não o investidor.</p>
<h3>5. Cap rate, yield líquido e ROI</h3>
<p>Com o NOI na mão, divida pelo valor do imóvel para o cap rate; divida pelo capital total investido (preço + custos de aquisição + reforma) para o ROI antes do IR; e desconte a tributação aplicável para chegar ao retorno de bolso.</p>
<div class="callout"><strong>Regra prática:</strong> se o vendedor apresenta apenas "1% ao mês", peça três documentos — contrato de locação vigente, últimos doze boletos de condomínio e a guia de IPTU. Sem isso, não existe cálculo, existe expectativa.</div>
`,
    },
    {
      id: "simulacao",
      title: "Simulação aberta: sala de 42 m² em edifício corporativo",
      html: `
<p>Os números a seguir são uma <strong>simulação didática</strong> com premissas explícitas, não uma projeção de mercado nem uma oferta. Servem para mostrar o efeito de cada linha sobre o resultado final.</p>
<table>
<thead><tr><th>Linha</th><th>Premissa</th><th>Valor anual</th></tr></thead>
<tbody>
<tr><td>Valor do imóvel</td><td>R$ 620.000</td><td>—</td></tr>
<tr><td>Custos de aquisição</td><td>ITBI + registro + assessoria ≈ 4,5%</td><td>R$ 27.900</td></tr>
<tr><td>Readequação inicial</td><td>Pintura, forro, elétrica</td><td>R$ 22.000</td></tr>
<tr><td><strong>Capital investido</strong></td><td>Soma dos itens acima</td><td><strong>R$ 669.900</strong></td></tr>
<tr><td>Aluguel mensal de mercado</td><td>R$ 5.200</td><td>R$ 62.400</td></tr>
<tr><td>(−) Vacância e inadimplência</td><td>10%</td><td>−R$ 6.240</td></tr>
<tr><td>(−) Administração</td><td>9% da receita efetiva</td><td>−R$ 5.054</td></tr>
<tr><td>(−) Condomínio/IPTU em meses vagos</td><td>1,2 mês/ano</td><td>−R$ 2.640</td></tr>
<tr><td>(−) Manutenção e provisão de CAPEX</td><td>4% da receita potencial</td><td>−R$ 2.496</td></tr>
<tr><td>(−) Seguro predial do locador</td><td>Estimativa</td><td>−R$ 900</td></tr>
<tr><td><strong>NOI</strong></td><td>Receita operacional líquida</td><td><strong>R$ 45.070</strong></td></tr>
</tbody>
</table>
<p>Com esses números:</p>
<ul>
<li><strong>Yield bruto:</strong> R$ 62.400 ÷ R$ 620.000 = <strong>10,06% a.a.</strong> (0,84% ao mês)</li>
<li><strong>Cap rate:</strong> R$ 45.070 ÷ R$ 620.000 = <strong>7,27% a.a.</strong></li>
<li><strong>ROI antes do IR:</strong> R$ 45.070 ÷ R$ 669.900 = <strong>6,73% a.a.</strong></li>
<li><strong>ROI após IR</strong> (pessoa física, alíquota efetiva hipotética de 20,6% sobre o aluguel tributável): aproximadamente <strong>5,4% a.a.</strong></li>
</ul>
<p>A distância entre 10,06% e 5,4% é a lição central deste artigo. Nenhum dos dois números é mentira: um é o aluguel dividido pelo preço, o outro é o dinheiro que sobra. Quem compara o primeiro com a taxa de um título público está comparando coisas diferentes.</p>
<p>Repare também na sensibilidade: reduzir a vacância de 10% para 5% eleva o NOI em cerca de R$ 3.100 no ano e move o cap rate para perto de 7,8%. É por isso que a qualidade do contrato e da garantia pesa mais do que a decoração do hall.</p>
`,
    },
    {
      id: "premissas-de-mercado",
      title: "Como escolher premissas defensáveis (e onde buscar dados)",
      html: `
<p>Uma projeção só é útil quando cada premissa tem origem declarada. Três fontes públicas ajudam a ancorar o exercício:</p>
<ul>
<li><strong>Índices de reajuste.</strong> IGP-M e IPCA são os índices mais usados em contratos comerciais. O IPCA é apurado pelo <a href="https://www.ibge.gov.br/" target="_blank" rel="noopener">IBGE</a>; o IGP-M, pela FGV. A escolha entre eles muda o comportamento da receita ao longo do contrato, porque o IGP-M é mais sensível a preços no atacado e ao câmbio.</li>
<li><strong>Custo de oportunidade.</strong> A taxa Selic e as expectativas do <a href="https://www.bcb.gov.br/" target="_blank" rel="noopener">Banco Central</a> definem o piso de comparação. Quando a taxa livre de risco sobe, o cap rate exigido pelo mercado tende a subir também — e preços de imóveis geradores de renda tendem a ficar sob pressão.</li>
<li><strong>Comportamento de preços e aluguéis.</strong> Séries de mercado como as publicadas por entidades setoriais e institutos de pesquisa (por exemplo, o Índice FipeZap, calculado pela <a href="https://www.fipe.org.br/" target="_blank" rel="noopener">Fipe</a>) ajudam a checar se o aluguel pedido está dentro da faixa do submercado.</li>
</ul>
<p>Regra editorial que vale para o investidor: sempre registre o <em>período</em> a que o dado se refere e distinga fato de estimativa. Um cap rate observado em transações fechadas no ano passado é um fato histórico; o cap rate de saída daqui a cinco anos é uma projeção.</p>
`,
    },
    {
      id: "localizacao-e-demanda",
      title: "Localização, demanda e liquidez: o que sustenta o aluguel no tempo",
      html: `
<p>Rentabilidade não se defende com planilha, se defende com demanda. Antes de olhar preço, avalie a probabilidade de o espaço estar ocupado nos próximos dez anos.</p>
<h3>Indicadores de demanda que realmente importam</h3>
<ul>
<li><strong>Densidade de atividade compatível.</strong> Uma sala médica precisa de vizinhança de saúde: laboratórios, hospitais, farmácias, estacionamento e transporte. Um escritório precisa de malha de metrô e serviços.</li>
<li><strong>Estoque futuro.</strong> Novos empreendimentos em construção no raio de um quilômetro são concorrência direta na hora da renovação.</li>
<li><strong>Tempo médio de absorção.</strong> Quantos dias unidades semelhantes ficam anunciadas? Portais e corretoras locais mostram isso melhor que qualquer relatório.</li>
<li><strong>Perfil do condomínio.</strong> Taxa alta, fundo de reserva baixo e inadimplência condominial elevada corroem a atratividade da unidade mesmo com boa localização.</li>
</ul>
<h3>Metragem e divisibilidade</h3>
<p>Unidades muito pequenas costumam ter maior giro e maior custo relativo de readequação; unidades grandes têm menos candidatos, porém contratos mais longos. Em edifícios médicos, salas entre 30 m² e 60 m² tendem a ter público amplo — de dentistas a psicólogos e fisioterapeutas —, o que ajuda na liquidez de locação.</p>
<h3>Liquidez de venda</h3>
<p>Imóvel comercial é menos líquido que ativo financeiro. Considere que a saída pode levar meses e que o comprador seguinte vai precificar pelo NOI. Manter o contrato saudável e a documentação organizada é, na prática, uma estratégia de valorização.</p>
`,
    },
    {
      id: "riscos",
      title: "Riscos reais: vacância, revisional, obsolescência e concentração",
      html: `
<p>Análise séria começa listando o que pode dar errado — e quanto custa cada cenário.</p>
<ul>
<li><strong>Vacância prolongada.</strong> O maior destruidor de retorno. Seis meses vagos em um contrato de cinco anos consomem cerca de 10% da receita do período, além dos custos fixos.</li>
<li><strong>Ação revisional de aluguel.</strong> Após três anos de contrato, a legislação permite revisão judicial do valor para adequá-lo ao mercado. Se você comprou precificando um aluguel acima da média, o risco é seu.</li>
<li><strong>Obsolescência técnica.</strong> Prédios sem infraestrutura elétrica, climatização adequada, acessibilidade ou conectividade perdem inquilinos para empreendimentos novos, mesmo na mesma rua.</li>
<li><strong>Concentração.</strong> Uma unidade, um inquilino: a receita é binária. Diversificar entre duas ou três unidades menores, em edifícios diferentes, reduz a variância do fluxo de caixa.</li>
<li><strong>Risco regulatório e de condomínio.</strong> Restrição de uso na convenção, ausência de AVCB, irregularidade de habite-se ou pendência de acessibilidade podem inviabilizar determinados locatários.</li>
</ul>
<div class="callout"><strong>Teste de estresse mínimo:</strong> recalcule o ROI com (1) aluguel 15% menor, (2) vacância de 20% no primeiro ano e (3) cap rate de saída 1 ponto percentual acima do de entrada. Se a operação continua fazendo sentido, a margem de segurança existe.</div>
`,
    },
    {
      id: "tributacao",
      title: "Tributação do aluguel: pessoa física, pessoa jurídica e o impacto no retorno",
      html: `
<p>A estrutura de titularidade altera o retorno líquido de forma relevante — e não existe resposta única. O que existe é um cálculo que depende do volume de receita, do número de imóveis, do regime tributário e do objetivo sucessório.</p>
<h3>Pessoa física</h3>
<p>O aluguel recebido é tributado pela tabela progressiva do IRPF, com recolhimento mensal via carnê-leão quando pago por pessoa física, conforme regras da <a href="https://www.gov.br/receitafederal/pt-br" target="_blank" rel="noopener">Receita Federal</a>. Despesas como IPTU, condomínio pago pelo proprietário e comissão de administração podem ser deduzidas quando o ônus é do locador, o que reduz a base de cálculo.</p>
<h3>Pessoa jurídica</h3>
<p>Uma empresa cujo objeto inclua a locação de imóveis próprios pode apurar o resultado pelo lucro presumido, com tributação incidente sobre a receita e alíquotas efetivas que variam conforme o porte e a existência de adicional de IRPJ. A comparação com a pessoa física precisa considerar, além dos tributos federais, custos contábeis, obrigações acessórias e a tributação na eventual venda do imóvel.</p>
<h3>Holding patrimonial</h3>
<p>A <a href="/glossary/what-is-holding-familiar-imoveis">holding familiar</a> costuma ser discutida por três motivos: eficiência na apuração da renda de locação, organização societária e planejamento sucessório. Não é um instrumento de isenção. A integralização de imóveis ao capital social, por exemplo, envolve análise de ITBI e da atividade preponderante da sociedade.</p>
<p>Nenhuma dessas rotas deve ser escolhida por regra de bolso. O resultado depende da estrutura, do regime tributário adotado e da situação individual — o cálculo comparativo com um contador e um advogado tributarista é parte do custo de fazer certo.</p>
`,
    },
    {
      id: "comparacoes",
      title: "Sala comercial, fundo imobiliário ou renda fixa? Comparando com honestidade",
      html: `
<p>A comparação justa exige alinhar três eixos: retorno líquido, liquidez e esforço de gestão.</p>
<table>
<thead><tr><th>Critério</th><th>Sala comercial direta</th><th>Fundo imobiliário</th><th>Renda fixa</th></tr></thead>
<tbody>
<tr><td>Controle sobre o ativo</td><td>Total</td><td>Nenhum</td><td>Nenhum</td></tr>
<tr><td>Liquidez</td><td>Baixa (meses)</td><td>Alta (bolsa)</td><td>Alta a média</td></tr>
<tr><td>Ticket mínimo</td><td>Alto</td><td>Baixo</td><td>Baixo</td></tr>
<tr><td>Esforço de gestão</td><td>Alto</td><td>Baixo</td><td>Mínimo</td></tr>
<tr><td>Alavancagem possível</td><td>Sim (financiamento)</td><td>Limitada</td><td>Não</td></tr>
<tr><td>Risco de concentração</td><td>Alto</td><td>Diluído</td><td>Emissor</td></tr>
</tbody>
</table>
<p>O argumento do investidor direto costuma ser a possibilidade de <strong>criar valor</strong>: comprar abaixo do mercado, reposicionar o espaço, melhorar o contrato e capturar o ganho no cap rate de saída. Esse prêmio existe, mas é pago em trabalho, tempo e risco de execução. Quem não pretende exercer essa gestão dificilmente será remunerado por ela.</p>
`,
    },
    {
      id: "checklist",
      title: "Checklist antes de assinar a proposta de compra",
      html: `
<p>Uma verificação disciplinada custa poucos dias e evita anos de prejuízo. O aprofundamento está no nosso material de <a href="/glossary/what-is-due-diligence">due diligence</a> e na editoria de <a href="/categoria/due-diligence">Due Diligence</a>.</p>
<ol>
<li>Matrícula atualizada, com análise de ônus, penhoras e averbações;</li>
<li>Certidões do vendedor (pessoa física e jurídica) e verificação de risco de fraude à execução;</li>
<li>Convenção e regimento do condomínio, com restrições de uso e horários;</li>
<li>Últimas doze cotas condominiais, balancete e fundo de reserva;</li>
<li>IPTU quitado e valor venal atualizado;</li>
<li>Habite-se, AVCB e conformidade de acessibilidade;</li>
<li>Contrato de locação vigente, aditivos, garantia e histórico de pagamentos;</li>
<li>Laudo técnico de instalações elétricas, hidráulicas e climatização;</li>
<li>Pesquisa de aluguel praticado em unidades comparáveis do mesmo edifício;</li>
<li>Simulação de fluxo de caixa com três cenários (base, conservador e estressado).</li>
</ol>
<div class="callout"><strong>Sinal de alerta:</strong> vendedor que resiste a entregar boletos de condomínio e o contrato de locação com o histórico de pagamentos costuma estar escondendo vacância recente, inadimplência ou despesa extraordinária aprovada em assembleia.</div>
`,
    },
    {
      id: "erros-comuns",
      title: "Sete erros que destroem a rentabilidade de sala comercial",
      html: `
<ol>
<li><strong>Usar yield bruto como se fosse retorno.</strong> Ignora vacância, administração e tributos.</li>
<li><strong>Comprar contrato, não imóvel.</strong> Um aluguel acima do mercado embutido no preço vira revisional na renovação.</li>
<li><strong>Desprezar o condomínio.</strong> Taxa alta reduz a faixa de inquilinos possíveis e o aluguel líquido alcançável.</li>
<li><strong>Subestimar o CAPEX de troca de inquilino.</strong> Cada nova locação costuma exigir readequação e comissão.</li>
<li><strong>Não provisionar meses vagos.</strong> Reserva de caixa equivalente a seis meses de custos fixos é higiene financeira.</li>
<li><strong>Escolher índice de reajuste sem análise.</strong> A diferença entre IGP-M e IPCA se acumula ao longo de cinco anos.</li>
<li><strong>Definir a estrutura tributária depois da compra.</strong> Decidir entre pessoa física e jurídica antes evita custos de reorganização.</li>
</ol>
`,
    },
    {
      id: "conclusao",
      title: "Conclusão: o retorno está na premissa, não na promessa",
      html: `
<p>Avaliar uma sala comercial para investimento é, no fundo, um exercício de disciplina. O investidor que abre o cálculo em receita potencial, vacância, despesas, NOI, ROI e retorno total consegue comparar oportunidades diferentes com o mesmo régua — e negociar com argumento, não com intuição.</p>
<p>Nenhum imóvel entrega rentabilidade garantida. O que se pode construir é margem de segurança: comprar com premissas conservadoras, escolher submercado com demanda comprovada, estruturar contrato e garantia com rigor e manter reserva para os meses vazios. Quando essas quatro peças estão no lugar, o rendimento deixa de ser promessa e passa a ser consequência de um processo repetível.</p>
<p>O próximo passo natural é proteger a receita já contratada — tema do nosso guia sobre garantias na locação comercial, que fecha o ciclo entre comprar bem e receber sempre.</p>
`,
    },
  ],
  faqs: [
    {
      q: "Quanto rende, em média, uma sala comercial alugada?",
      a: "Não existe média que sirva para todos os casos: o rendimento depende do preço pago, do aluguel de mercado, da vacância do submercado, das despesas do proprietário e da tributação. O caminho correto é calcular o yield líquido e o ROI do imóvel específico, com premissas documentadas, em vez de aplicar uma regra genérica de 'x% ao mês'.",
    },
    {
      q: "Vale a pena comprar sala comercial para alugar?",
      a: "Vale quando o investidor consegue comprar a um preço que suporte vacância realista, quando há demanda comprovada no entorno e quando existe disposição para gerir contrato, manutenção e relação com o inquilino. Sem esses três elementos, um fundo imobiliário tende a oferecer exposição semelhante com menos esforço e mais liquidez.",
    },
    {
      q: "Como calcular o cap rate de um imóvel comercial?",
      a: "Divida a receita operacional líquida anual (aluguel efetivo menos despesas operacionais do proprietário, sem financiamento e sem imposto de renda) pelo valor do imóvel. O resultado permite comparar ativos e estimar valor a partir da renda, usando o cap rate praticado em transações semelhantes.",
    },
    {
      q: "Qual a diferença entre ROI, cap rate e yield?",
      a: "Cap rate mede o desempenho do ativo em relação ao seu valor. Yield mede o rendimento em relação ao preço, podendo ser bruto ou líquido. ROI mede o retorno sobre o capital que o investidor efetivamente desembolsou, incluindo custos de aquisição, reformas e, quando bem calculado, a tributação.",
    },
    {
      q: "Qual metragem de sala comercial é mais fácil de alugar?",
      a: "Depende do público do edifício. Em prédios médicos, unidades de 30 m² a 60 m² costumam atender a um leque amplo de especialidades, o que amplia o número de candidatos. Em lajes corporativas, a facilidade está mais ligada à divisibilidade, à infraestrutura elétrica e de climatização e ao custo condominial por metro quadrado.",
    },
    {
      q: "Quanto custa manter uma sala comercial vazia?",
      a: "Nos meses de vacância, o proprietário assume condomínio, IPTU, seguro e manutenção. Em muitas unidades, esse custo mensal equivale a algo entre 25% e 45% do valor do aluguel, o que significa que cada mês vago tem impacto maior do que apenas a receita não recebida.",
    },
    {
      q: "Financiar a compra melhora ou piora o retorno?",
      a: "O financiamento amplia o resultado nos dois sentidos. Se o custo da dívida for inferior ao cap rate do imóvel, a alavancagem tende a elevar o retorno sobre o capital próprio; se for superior, ela reduz. Além disso, a parcela fixa continua vencendo durante a vacância, o que aumenta o risco de caixa.",
    },
    {
      q: "É melhor comprar no nome da pessoa física ou de uma pessoa jurídica?",
      a: "A resposta depende do volume de receita de aluguel, da quantidade de imóveis, do regime tributário escolhido, dos custos de manutenção da estrutura e dos objetivos sucessórios. Estruturas societárias podem ser eficientes em determinados cenários, mas envolvem custos e obrigações — a comparação deve ser feita caso a caso com contador e advogado.",
    },
    {
      q: "Qual índice de reajuste escolher no contrato: IGP-M ou IPCA?",
      a: "Ambos são usados em locação comercial. O IGP-M tende a apresentar oscilações mais fortes por conta da influência de preços no atacado e do câmbio; o IPCA acompanha a inflação ao consumidor. A escolha deve considerar o horizonte do contrato, a previsibilidade desejada e o poder de negociação das partes.",
    },
    {
      q: "Como saber se o aluguel pedido está acima do mercado?",
      a: "Compare com unidades semelhantes no mesmo edifício e no raio de poucas quadras, ajustando por metragem, andar, estado de conservação e custo condominial. Peça também o histórico de reajustes do contrato vigente: contratos antigos podem estar defasados para cima ou para baixo em relação à realidade atual.",
    },
  ],
  sources: [
    { label: "Lei nº 8.245/1991 — Lei do Inquilinato (Planalto)", href: "https://www.planalto.gov.br/ccivil_03/leis/l8245.htm" },
    { label: "Banco Central do Brasil — taxa Selic e expectativas de mercado", href: "https://www.bcb.gov.br/" },
    { label: "IBGE — Índice Nacional de Preços ao Consumidor Amplo (IPCA)", href: "https://www.ibge.gov.br/" },
    { label: "Receita Federal — tributação de rendimentos de aluguel", href: "https://www.gov.br/receitafederal/pt-br" },
  ],
  recommended: [
    "garantia-locaticia-locacao-comercial",
    "espacos-comerciais-1-2-porcento-ao-mes",
    "consultorio-medico-4200-liquidos-sp",
    "case-3-consultorios-moema-roi",
  ],
  disclaimer:
    "Conteúdo jornalístico e educacional. Não constitui recomendação de investimento, consultoria tributária ou jurídica. Simulações utilizam premissas explícitas e não representam promessa de rentabilidade. Consulte profissionais habilitados antes de decidir.",
};