import cover from "@/assets/art-avaliacao-imovel-cover.jpg";
import inline from "@/assets/art-avaliacao-imovel-inline.jpg";
import type { Longform } from "./types";

export const avaliacaoImovelComercialQuantoVale: Longform = {
  slug: "avaliacao-imovel-comercial-quanto-vale",
  seoTitle:
    "Avaliação de Imóvel Comercial: Como Descobrir Quanto Vale Antes de Comprar ou Vender",
  metaDescription:
    "Métodos de avaliação de imóvel comercial: comparativo de mercado, renda e custo, laudo NBR 14653, cap rate implícito e os erros que distorcem o preço.",
  primaryKeyword: "avaliação de imóvel comercial",
  secondaryKeywords: [
    "laudo de avaliação imobiliária",
    "quanto vale meu imóvel comercial",
    "método da renda avaliação imóvel",
    "cap rate de imóvel comercial",
    "valor de mercado de sala comercial",
    "due diligence imobiliária",
    "imóvel comercial para renda",
    "gestão de imóveis comerciais",
    "financiamento de imóvel comercial",
    "planejamento tributário imobiliário",
  ],
  longTails: [
    "como saber quanto vale um imóvel comercial alugado",
    "como calcular o valor de uma sala comercial pelo aluguel",
    "quanto custa um laudo de avaliação de imóvel comercial",
    "qual a diferença entre valor de mercado e valor patrimonial",
    "como avaliar um imóvel comercial vago",
    "o que é a NBR 14653 e para que serve",
    "quem pode assinar um laudo de avaliação imobiliária",
    "como negociar o preço de um imóvel comercial usando o cap rate",
    "avaliação de imóvel comercial para holding e integralização",
    "como o banco avalia um imóvel comercial para financiamento",
    "vale a pena pagar avaliação antes de comprar sala comercial",
    "como comparar preço por metro quadrado de imóveis comerciais",
  ],
  cover: {
    file: "art-avaliacao-imovel-cover.jpg",
    src: cover,
    alt: "Fachada de edifício comercial moderno em vidro e concreto sob luz suave de fim de tarde",
    caption:
      "Preço é o que se pede. Valor é o que a renda, o mercado e o custo de reposição sustentam — e os três raramente coincidem.",
    description:
      "Detalhe arquitetônico de fachada de edifício comercial contemporâneo com esquadrias de vidro, entrada envidraçada e iluminação natural difusa.",
    prompt:
      "Ultra-realistic cinematic editorial photograph of a modern commercial building facade, glass office tower in soft late-afternoon light, sharp architectural lines, shallow depth of field, premium financial real-estate magazine aesthetic, no text, no people",
  },
  inline: {
    file: "art-avaliacao-imovel-inline.jpg",
    src: inline,
    alt: "Mesa de escritório com plantas arquitetônicas, calculadora, caneta tinteiro e trena ao lado de notebook",
    caption:
      "Laudo bem feito é rastreável: cada premissa, cada comparável e cada ajuste podem ser conferidos linha por linha.",
    description:
      "Composição fotográfica de mesa de trabalho profissional com projeto arquitetônico impresso, calculadora, caneta e instrumento de medição sob luz de janela.",
    prompt:
      "Ultra-realistic cinematic close-up photograph of a professional desk in a premium office: architectural floor plans, a calculator, a fountain pen and a measuring tape beside a laptop, warm directional window light, shallow depth of field, financial magazine editorial aesthetic, no readable text, no people",
  },
  inlineAfter: 3,
  lead:
    "Quase toda decisão ruim em imóvel comercial começa no mesmo ponto: alguém aceitou o preço do anúncio como se fosse o valor do ativo. Em um mercado sem preço público de tela, onde cada sala, loja ou galpão tem características próprias, avaliar é a etapa que define se o investidor entra comprando renda ou comprando otimismo alheio. E avaliar imóvel comercial não é o mesmo que avaliar apartamento: aqui o valor nasce da capacidade de gerar aluguel, e essa capacidade depende de contrato, inquilino, vacância e liquidez de saída. Este guia percorre os três métodos consagrados de avaliação, mostra a conta do método da renda aberta linha por linha, explica quando o laudo técnico é indispensável e lista as distorções que mais inflam preços no mercado brasileiro.",
  sections: [
    {
      id: "preco-valor-custo",
      title: "Preço, valor e custo: três números diferentes que quase todo anúncio confunde",
      html: `
<p>A confusão entre esses três conceitos é a origem da maior parte das negociações mal calibradas.</p>
<ul>
<li><strong>Preço</strong> é o que o vendedor pede ou o que foi efetivamente pago em uma transação. É um fato histórico ou uma pretensão.</li>
<li><strong>Valor de mercado</strong> é a estimativa do montante pelo qual o imóvel seria negociado entre partes independentes, bem informadas, sem pressão de tempo. É uma conclusão técnica, com data de referência.</li>
<li><strong>Custo</strong> é o desembolso para produzir ou reproduzir o imóvel: terreno, obra, projeto, licenças. Não se confunde com valor.</li>
</ul>
<p>Um galpão pode custar caro para construir e valer pouco se não houver demanda de locação na região. Uma loja pode valer muito acima do custo se o ponto gerar aluguel elevado. Preço alto não prova valor; custo alto tampouco.</p>
<div class="lf-box"><strong>A pergunta que reposiciona a negociação.</strong> Em vez de "quanto custa este imóvel", pergunte "qual aluguel líquido este imóvel sustenta de forma recorrente". O valor sai dessa resposta. É a mesma lógica aplicada na análise de <a href="/artigo/sala-comercial-para-investimento-roi-cap-rate-yield">ROI, cap rate e yield de sala comercial</a>, invertida: em vez de medir o retorno de um preço dado, você deduz o preço a partir do retorno exigido.</div>
<h3>Valor de mercado, valor patrimonial e valor de liquidação</h3>
<p>São finalidades distintas e produzem números distintos para o mesmo imóvel. Valor de mercado orienta compra e venda em condições normais. Valor patrimonial é registro contábil, sujeito a regras próprias. Valor de liquidação forçada considera venda em prazo curto, tipicamente com desconto relevante. Pedir "uma avaliação" sem declarar a finalidade é pedir um número sem endereço.</p>
`,
    },
    {
      id: "tres-metodos",
      title: "Os três métodos consagrados de avaliação e quando cada um manda",
      html: `
<p>A prática técnica brasileira se organiza em torno da <strong>NBR 14653</strong>, norma da ABNT que trata da avaliação de bens e, em partes específicas, de imóveis urbanos. Ela estabelece procedimentos, níveis de fundamentação e requisitos de laudo. Para o investidor, o essencial é entender a lógica de cada caminho.</p>
<h3>1. Método comparativo direto de dados de mercado</h3>
<p>Compara o imóvel avaliado com transações e ofertas de imóveis semelhantes, ajustando diferenças. É o método preferencial quando existe amostra suficiente de comparáveis.</p>
<p><strong>Ajustes que precisam aparecer:</strong> área, andar, posição no edifício, estado de conservação, idade, vaga de garagem, fachada, testada comercial, condomínio, elevador, acessibilidade, condição de oferta ou de negócio fechado.</p>
<p><strong>Limite:</strong> em imóveis comerciais especializados — clínica adaptada, galpão sob medida, loja de esquina única — comparáveis verdadeiros são escassos, e o método perde poder.</p>
<h3>2. Método da renda (capitalização da renda)</h3>
<p>Estima o valor a partir da renda que o imóvel gera ou pode gerar, capitalizada por uma taxa que reflete o risco do ativo. É o método natural para imóvel comercial de renda, especialmente quando já existe contrato de locação vigente.</p>
<h3>3. Método involutivo e método da quantificação de custo</h3>
<p>O involutivo estima valor de terreno a partir do resultado de um empreendimento hipotético viável. O da quantificação de custo apura o custo de reedição das benfeitorias, com depreciação. São usados em terrenos, imóveis atípicos e situações em que não há mercado observável — e frequentemente como método de checagem, não como resposta principal.</p>
<table><thead><tr><th>Situação</th><th>Método mais adequado</th><th>Cuidado principal</th></tr></thead><tbody>
<tr><td>Sala comercial em edifício com muitas unidades semelhantes</td><td>Comparativo de mercado</td><td>Diferenciar oferta de anúncio e negócio realmente fechado</td></tr>
<tr><td>Imóvel alugado com contrato longo</td><td>Renda</td><td>Aluguel contratado acima do mercado infla o valor</td></tr>
<tr><td>Galpão ou clínica com especificação específica</td><td>Renda, checado por custo</td><td>Reaproveitamento limitado do imóvel</td></tr>
<tr><td>Imóvel vago sem histórico de locação</td><td>Comparativo, com renda potencial estimada</td><td>Estimar aluguel de mercado, não o desejado</td></tr>
<tr><td>Terreno com potencial construtivo</td><td>Involutivo</td><td>Zoneamento e viabilidade real do projeto</td></tr>
<tr><td>Imóvel único, sem comparáveis</td><td>Custo de reedição</td><td>Custo não é valor quando não há demanda</td></tr>
</tbody></table>
`,
    },
    {
      id: "metodo-da-renda",
      title: "Método da renda na prática: a conta aberta linha por linha",
      html: `
<p>A lógica é direta: o valor do imóvel é o resultado operacional líquido dividido pela taxa de capitalização exigida. Escrito de outro modo, <strong>valor = NOI ÷ cap rate</strong>. Cada elemento dessa fração precisa ser construído com cuidado.</p>
<h3>Passo 1 — Receita potencial bruta</h3>
<p>Aluguel de mercado do imóvel multiplicado por doze. Atenção: aluguel de mercado, não necessariamente o aluguel contratado. Se o contrato vigente está acima do praticado na região, a diferença é temporária e não deve ser eternizada na avaliação.</p>
<h3>Passo 2 — Vacância e perdas</h3>
<p>Desconto do período estimado sem locatário e de perdas com inadimplência. Em imóvel de renda, essa linha depende de tipologia e microlocalização, não de média nacional.</p>
<h3>Passo 3 — Despesas não repassáveis</h3>
<p>Administração, seguro do proprietário, manutenção estrutural, reserva de reposição e despesas que ficam com o dono mesmo com o imóvel locado. Condomínio e IPTU costumam ser do locatário na locação comercial, mas passam a ser do proprietário durante a vacância — e nesse período deixam de ser detalhe.</p>
<h3>Passo 4 — Taxa de capitalização</h3>
<p>Aqui reside o maior impacto no resultado. A taxa reflete risco: tipologia, qualidade do inquilino, prazo de contrato, liquidez do mercado local e custo de oportunidade. Referências de juros e indicadores publicados pelo <a href="https://www.bcb.gov.br" target="_blank" rel="noopener">Banco Central</a> ajudam a contextualizar o custo de oportunidade, mas não substituem a leitura de risco do ativo específico.</p>
<h3>Simulação ilustrativa — conjunto comercial locado de 90 m²</h3>
<p>Premissas declaradas apenas para demonstrar o método: aluguel de mercado estimado em R$ 78 por m² por mês; vacância e perdas projetadas em 7%; administração de 8% da receita efetiva; seguro e manutenção estrutural de R$ 4.200 ao ano; reserva de reposição de 3% da receita efetiva. Não constitui projeção de resultado.</p>
<table><thead><tr><th>Linha</th><th>Valor anual</th></tr></thead><tbody>
<tr><td>Receita potencial bruta (90 m² x R$ 78 x 12)</td><td>R$ 84.240</td></tr>
<tr><td>(-) Vacância e perdas (7%)</td><td>R$ 5.897</td></tr>
<tr><td>Receita efetiva</td><td>R$ 78.343</td></tr>
<tr><td>(-) Administração (8%)</td><td>R$ 6.267</td></tr>
<tr><td>(-) Seguro e manutenção estrutural</td><td>R$ 4.200</td></tr>
<tr><td>(-) Reserva de reposição (3%)</td><td>R$ 2.350</td></tr>
<tr><td>NOI (resultado operacional líquido)</td><td>R$ 65.526</td></tr>
</tbody></table>
<h3>O mesmo NOI, três valores diferentes</h3>
<table><thead><tr><th>Cap rate exigido</th><th>Valor estimado do imóvel</th><th>Leitura de risco implícita</th></tr></thead><tbody>
<tr><td>7,0% ao ano</td><td>cerca de R$ 936.000</td><td>Mercado líquido, inquilino sólido, contrato longo</td></tr>
<tr><td>8,5% ao ano</td><td>cerca de R$ 771.000</td><td>Condição intermediária de risco e liquidez</td></tr>
<tr><td>10,0% ao ano</td><td>cerca de R$ 655.000</td><td>Vacância provável, mercado local raso, contrato curto</td></tr>
</tbody></table>
<p>A distância entre R$ 936 mil e R$ 655 mil é o mesmo imóvel, com o mesmo aluguel. Só a taxa mudou. É por isso que discutir cap rate é discutir preço: quem aceita taxa menor está pagando mais pelo mesmo fluxo, e precisa ter razão técnica para isso.</p>
<div class="lf-box"><strong>Ferramenta de negociação.</strong> Calcule o cap rate implícito no preço pedido: divida o NOI estimado pelo valor do anúncio. Se o resultado ficar abaixo do que ativos comparáveis entregam na mesma região, o pedido está acima do mercado — e agora existe um argumento numérico, não uma impressão.</div>
`,
    },
    {
      id: "laudo-tecnico",
      title: "Quando o laudo técnico deixa de ser opcional",
      html: `
<p>Uma estimativa própria serve para triagem. Existem situações, porém, em que um laudo assinado por profissional habilitado é exigência prática ou proteção necessária.</p>
<ul>
<li><strong>Financiamento e crédito com garantia imobiliária.</strong> Instituições financeiras avaliam o imóvel pelos próprios critérios e a diferença entre o preço negociado e o valor de garantia define quanto de capital próprio será necessário.</li>
<li><strong>Integralização de imóvel em pessoa jurídica.</strong> A transferência para uma estrutura societária tem efeitos tributários e patrimoniais, e o valor atribuído precisa de fundamentação documentada. O tema é tratado no guia sobre <a href="/artigo/holding-imobiliaria-tributacao-aluguel-comercial">holding imobiliária e tributação de aluguel comercial</a>.</li>
<li><strong>Partilhas, inventários e dissoluções.</strong> Divisão patrimonial sem laudo tende a gerar litígio.</li>
<li><strong>Discussões judiciais e ação revisional de aluguel.</strong> Aluguel de mercado precisa ser demonstrado tecnicamente.</li>
<li><strong>Compra de portfólio ou ativo de ticket elevado.</strong> Nesses casos, o custo do laudo é irrelevante frente ao risco de erro de precificação.</li>
</ul>
<h3>O que um laudo confiável precisa conter</h3>
<ol>
<li>Identificação do imóvel, matrícula e finalidade declarada da avaliação</li>
<li>Data de referência do valor — avaliação sem data é opinião solta</li>
<li>Vistoria realizada, com registro fotográfico e descrição de conservação</li>
<li>Amostra de comparáveis, com fonte e tratamento dos dados</li>
<li>Método adotado, premissas e justificativa da taxa utilizada</li>
<li>Pressupostos, ressalvas e limitações do trabalho</li>
<li>Identificação e habilitação técnica do responsável, com registro profissional</li>
</ol>
<div class="lf-box"><strong>Sinal de alerta.</strong> Laudo que apresenta um valor final sem mostrar comparáveis, sem declarar a taxa usada e sem data de referência não é avaliação: é número. Peça a memória de cálculo. Um trabalho bem feito é auditável linha por linha.</div>
`,
    },
    {
      id: "erros-de-precificacao",
      title: "Sete distorções que inflam preços de imóveis comerciais",
      html: `
<h3>1. Comparar anúncio com anúncio</h3>
<p>Preço de oferta embute expectativa e margem de negociação. Uma amostra formada apenas por anúncios tende a validar um patamar que o mercado não fechou.</p>
<h3>2. Usar preço por metro quadrado sem ajuste</h3>
<p>Metro quadrado de térreo com testada não vale o mesmo que metro quadrado de quinto andar sem vaga. Média de R$/m² de um edifício aplicada a uma unidade específica é atalho que erra em ambas as direções.</p>
<h3>3. Capitalizar aluguel acima do mercado</h3>
<p>Contrato herdado com valor elevado eleva o NOI e infla o valor. Se o aluguel cair na renovação, o comprador pagou por uma renda que não se repetiu.</p>
<h3>4. Ignorar a vacância na conta</h3>
<p>Avaliação com ocupação plena permanente descreve um cenário que não existe. Imóvel comercial troca de inquilino, e cada troca custa tempo, corretagem e adequação.</p>
<h3>5. Esquecer o CAPEX diferido</h3>
<p>Fachada, elevador, telhado, instalação elétrica antiga. Obras necessárias e adiadas são passivo econômico e precisam ser abatidas do valor.</p>
<h3>6. Tratar área construída como área útil</h3>
<p>Área comum, circulação e paredes não geram aluguel. O locatário paga pelo que usa. Confundir as duas medidas distorce todo o cálculo de R$/m².</p>
<h3>7. Desprezar o risco de liquidez</h3>
<p>Ativo que leva um ano para vender não vale o mesmo que um ativo equivalente vendido em três meses. Liquidez menor exige taxa maior — ou seja, valor menor.</p>
<p>Vários desses itens só aparecem quando a análise documental é feita com método, exatamente como descreve o <a href="/artigo/checklist-due-diligence-locacao">checklist de due diligence da locação comercial</a>: matrícula, ônus, regularidade do edifício, pendências fiscais e condominiais.</p>
`,
    },
    {
      id: "avaliar-imovel-vago",
      title: "Como avaliar um imóvel comercial vago, sem histórico de renda",
      html: `
<p>Imóvel vago não é imóvel sem valor: é imóvel cuja renda precisa ser estimada, e não observada. O procedimento muda em três pontos.</p>
<h3>1. Estimar o aluguel de mercado, não o desejado</h3>
<p>Pesquise locações efetivamente fechadas na região, para a mesma tipologia e faixa de área. Pergunte prazos de negociação e concessões — carência, desconto escalonado, benfeitorias por conta do proprietário. Aluguel anunciado sem concessões declaradas superestima a receita.</p>
<h3>2. Precificar o tempo de absorção</h3>
<p>Quanto tempo esse imóvel levaria para alugar? Esse período tem custo: condomínio, IPTU, manutenção, corretagem e capital parado. O valor deve refletir esse desembolso até a estabilização da renda.</p>
<h3>3. Somar o custo de adequação</h3>
<p>Se a locação exige obra — divisórias, ar-condicionado, acessibilidade, adaptação hidráulica — o valor precisa descontar esse investimento. É onde muita compra "barata" deixa de ser barata.</p>
<table><thead><tr><th>Etapa</th><th>Pergunta que resolve</th><th>Impacto no valor</th></tr></thead><tbody>
<tr><td>Aluguel de mercado</td><td>Quanto se fecha hoje nesta tipologia e nesta rua?</td><td>Define a base da capitalização</td></tr>
<tr><td>Tempo de absorção</td><td>Em quantos meses este imóvel aluga?</td><td>Reduz valor pelo custo de carregamento</td></tr>
<tr><td>Concessões usuais</td><td>Quantos meses de carência o mercado exige?</td><td>Reduz a receita efetiva do primeiro ciclo</td></tr>
<tr><td>Adequação necessária</td><td>Quanto de obra até ficar locável?</td><td>Abate do valor como CAPEX de entrada</td></tr>
<tr><td>Risco de tipologia</td><td>Quantos perfis de inquilino cabem aqui?</td><td>Menos perfis exigem cap rate maior</td></tr>
</tbody></table>
`,
    },
    {
      id: "usar-avaliacao",
      title: "Como transformar a avaliação em decisão de compra, venda ou financiamento",
      html: `
<h3>Na compra</h3>
<p>Defina antes o cap rate mínimo que remunera o risco do ativo e calcule o preço máximo compatível. Chegar à mesa com preço-teto derivado da renda substitui a negociação por impressão. Se o vendedor não aceita, a resposta não é subir o teto: é procurar outro ativo.</p>
<h3>Na venda</h3>
<p>Valor se defende com documentação. Contrato longo, inquilino de bom crédito, garantia adequada, imóvel regular e histórico de pagamento reduzem o risco percebido pelo comprador — e risco menor comprime o cap rate exigido, elevando o preço. Vender imóvel locado bem documentado é diferente de vender imóvel locado sem papel na mão.</p>
<h3>No financiamento</h3>
<p>Bancos financiam percentual do valor de avaliação deles, não do preço negociado. Quando o preço supera a avaliação bancária, a diferença sai do bolso do comprador. Descobrir isso antes da proposta evita reestruturar a operação no fim.</p>
<h3>No planejamento patrimonial</h3>
<p>Avaliação com data e fundamentação é insumo de partilha, sucessão, reorganização societária e demonstrações contábeis. Regras tributárias aplicáveis a ganho de capital, integralização e rendimentos de aluguel são publicadas pela <a href="https://www.gov.br/receitafederal" target="_blank" rel="noopener">Receita Federal</a>, e a legislação de referência está disponível no <a href="https://www.planalto.gov.br" target="_blank" rel="noopener">Portal da Legislação</a>. O tratamento concreto depende da estrutura, do regime tributário e da situação individual, e deve ser avaliado com contador e advogado.</p>
<div class="lf-box"><strong>Conclusão prática.</strong> Avaliar imóvel comercial é responder três perguntas em sequência: quanto de renda líquida esse ativo sustenta, qual taxa remunera o risco de receber essa renda e quanto custa colocá-lo em condição de gerar receita. Quem responde as três negocia com números. Quem responde nenhuma negocia com o argumento do vendedor.</div>
`,
    },
  ],
  faqs: [
    {
      q: "Como descobrir quanto vale meu imóvel comercial?",
      a: "Combine dois caminhos: compare com locações e vendas efetivamente fechadas de imóveis semelhantes na mesma região e capitalize a renda líquida que o imóvel sustenta por uma taxa compatível com o risco. Se os dois métodos apontarem faixas muito distantes, há algo a investigar — geralmente aluguel fora do mercado, vacância subestimada ou obra pendente.",
    },
    {
      q: "Qual a diferença entre avaliação pelo método comparativo e pelo método da renda?",
      a: "O comparativo deduz o valor de transações de imóveis parecidos, com ajustes de área, andar, conservação e localização. O método da renda calcula o valor a partir do resultado operacional líquido dividido pela taxa de capitalização exigida. Para imóvel de renda, o método da renda costuma ser o mais informativo; o comparativo serve de checagem.",
    },
    {
      q: "Como calcular o valor de uma sala comercial pelo aluguel?",
      a: "Some a receita anual de aluguel de mercado, desconte vacância, perdas e despesas não repassáveis para obter o resultado operacional líquido, e divida esse valor pela taxa de capitalização exigida. Aluguel mensal multiplicado por um número fixo de meses não é avaliação: ignora vacância, despesas e risco.",
    },
    {
      q: "O que é a NBR 14653 e por que ela importa?",
      a: "É a norma técnica brasileira de avaliação de bens, que padroniza procedimentos, métodos, níveis de fundamentação e conteúdo mínimo de laudo. Ela importa porque dá rastreabilidade ao número: um laudo aderente à norma mostra amostra, tratamento de dados, premissas e data de referência.",
    },
    {
      q: "Quem pode assinar um laudo de avaliação imobiliária?",
      a: "Profissionais legalmente habilitados, conforme a área de atuação e o registro no conselho profissional correspondente. Para o investidor, o ponto prático é verificar habilitação, registro ativo e experiência comprovada no tipo de imóvel avaliado, além de exigir a memória de cálculo.",
    },
    {
      q: "Como avaliar um imóvel comercial que está vago?",
      a: "Estime o aluguel de mercado com base em contratos realmente fechados na região, calcule o tempo provável de absorção e o custo de carregar o imóvel nesse período, e desconte o investimento necessário para deixá-lo locável. O valor sai da renda potencial ajustada por esses três fatores.",
    },
    {
      q: "Cap rate menor significa imóvel melhor?",
      a: "Não necessariamente. Cap rate menor significa preço maior para o mesmo fluxo de renda, geralmente justificado por menor risco: localização líquida, inquilino sólido, contrato longo. Aceitar taxa baixa em ativo de risco alto é pagar caro sem contrapartida.",
    },
    {
      q: "O banco avalia o imóvel pelo preço que eu negociei?",
      a: "Não. A instituição financeira faz avaliação própria e financia um percentual do valor que ela reconhece. Se o preço negociado ficar acima dessa avaliação, a diferença é aporte de capital próprio do comprador. Vale antecipar essa checagem antes de assinar proposta.",
    },
    {
      q: "Vale a pena pagar por uma avaliação antes de comprar?",
      a: "Em tickets relevantes, o custo do laudo é pequeno diante do risco de erro de preço, de CAPEX não previsto ou de aluguel superestimado. Em triagem inicial de várias oportunidades, uma estimativa própria pelo método da renda resolve a filtragem, e o laudo entra na etapa final.",
    },
    {
      q: "Avaliação de imóvel serve para integralização em holding?",
      a: "O valor atribuído ao imóvel em uma reorganização societária tem efeitos tributários e contábeis, e por isso precisa de fundamentação documentada com data de referência. As regras e os efeitos concretos dependem da legislação vigente, do regime tributário e da situação individual, e devem ser avaliados com contador e advogado.",
    },
  ],
  sources: [
    { label: "Banco Central do Brasil — taxas de referência e indicadores", href: "https://www.bcb.gov.br" },
    { label: "Receita Federal — rendimentos de aluguel e ganho de capital", href: "https://www.gov.br/receitafederal" },
    { label: "Portal da Legislação — legislação federal brasileira", href: "https://www.planalto.gov.br" },
    { label: "IBGE — índices e estatísticas econômicas", href: "https://www.ibge.gov.br" },
    { label: "Fipe — índices de mercado imobiliário", href: "https://www.fipe.org.br" },
  ],
  recommended: [
    "sala-comercial-para-investimento-roi-cap-rate-yield",
    "galpao-logistico-investimento-renda",
    "holding-imobiliaria-tributacao-aluguel-comercial",
    "checklist-due-diligence-locacao",
    "rentabilidade-por-m2-tabela-2026",
  ],
  disclaimer:
    "Conteúdo jornalístico e educativo. Não constitui laudo de avaliação, recomendação de investimento nem consultoria imobiliária, jurídica, contábil ou tributária. As simulações são ilustrativas, partem de premissas declaradas no texto e não representam promessa de rentabilidade ou de valorização. Avaliações formais exigem vistoria, pesquisa de mercado, data de referência e profissional habilitado. Verifique matrícula, regularidade do imóvel e legislação vigente antes de decidir.",
};
