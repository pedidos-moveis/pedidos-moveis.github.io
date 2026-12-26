---
layout: post-faq
title: "IBS e CBS em 2027: o que muda nos pedidos de venda e como o Pedidos Móveis já está preparado"
date: 2026-12-15 17:25:00 -0300
last_modified_at: 2026-12-26 15:28:00 -0300
meta_title: "IBS e CBS nos pedidos de venda em 2027 | Pedidos Móveis"
description: "Veja como calcular IBS e CBS nos pedidos de venda em 2027, conferir preços e parcelas no Pedidos Móveis e preparar a integração com o ERP."
author:
  name: "Pedidos Móveis"
  type: Organization
  url: "https://pedidosmoveis.com.br/"
categories: [Força de Vendas, Gestão de Pedidos]
tags: [IBS e CBS nos pedidos de venda, Reforma Tributária 2027, IBS e CBS 2027, cálculo de IBS e CBS, sistema de força de vendas, Reforma Tributária para distribuidores, Reforma Tributária para representantes comerciais]
permalink: /ibs-cbs-2027-pedidos-de-venda-reforma-tributaria/
lang: pt-BR
thumbnail: "/assets/images/ibs-cbs-pedidos-de-venda-2027.jpg"
image: "https://blog.pedidosmoveis.com.br/assets/images/ibs-cbs-pedidos-de-venda-2027.jpg"
image_alt: "Representante e compradora conferem IBS e CBS em um pedido de venda no balcão, ao lado do celular e das caixas de mercadoria."
featured: false
stylesheet: /assets/ibs-cbs-2027.css
script: /assets/ibs-cbs-2027.js
seo:
  type: Article
faq:
  - question: "IBS e CBS serão obrigatórios em 2027?"
    answer: "A cobrança efetiva de IBS e CBS começa em 1º de março de 2027 para as operações tributadas do regime regular. Até 28 de fevereiro, o destaque nos documentos fiscais exigidos continua em caráter de teste. Simples Nacional e MEI têm regras próprias."
  - question: "Quais serão as alíquotas de IBS e CBS em 2027?"
    answer: "Na regra geral, a CBS será de 10,4% e o IBS de 0,1%, sendo 0,05% estadual e 0,05% municipal. Há exceções conforme o produto e a operação."
  - question: "Empresas do Simples Nacional precisam calcular IBS e CBS?"
    answer: "Quem permanece no Simples Nacional sem optar pelo regime regular de IBS e CBS está dispensado do destaque até 28 de fevereiro de 2027. A obrigação de destaque começa em 1º de março. No Simples híbrido, a empresa segue o regime regular para esses dois tributos."
  - question: "Os preços dos produtos vão aumentar?"
    answer: "Não há reajuste automático de 10,5%. A CBS substitui o PIS e a Cofins. Custos, créditos, outros tributos e margem influenciam o preço de cada produto."
  - question: "É possível calcular IBS e CBS em pedidos offline?"
    answer: "Sim. Com o cálculo habilitado, o Pedidos Móveis usa os produtos, as operações e os perfis sincronizados antes da visita. Envie o pedido quando a conexão voltar."
  - question: "Como calcular IBS e CBS em um sistema de força de vendas?"
    answer: "Vincule os perfis tributários aos produtos ou NCMs e às operações de venda. Aplique as regras de cada item sobre a base correspondente, some os valores e confira o resultado com o ERP."
  - question: "O Pedidos Móveis já está preparado para a Reforma Tributária?"
    answer: "Sim. Nas contas habilitadas, o aplicativo calcula IBS e CBS por item e mostra os valores no resumo e no PDF. Valide os parâmetros com o contador e teste a integração com o ERP."
---

**Atualizado em {{ page.last_modified_at | date: "%d/%m/%Y" }}.** A cobrança efetiva de IBS e CBS nas operações tributadas do regime regular foi adiada para **1º de março de 2027**. Até 28 de fevereiro, o destaque nos documentos fiscais exigidos continua em caráter de teste. Veja [como o adiamento afeta os pedidos em aberto]({% post_url 2026-12-24-adiamento-reforma-tributaria-pedidos-de-venda %}).

Imagine uma visita em março de 2027. No balcão da loja, a compradora pede dez caixas de mercadoria e abre a agenda de pagamentos. “Tenho R$ 550 por parcela. Em duas vezes, dá para levar as dez?” O representante abre o pedido no celular para conferir os produtos, os impostos e o valor de cada parcela.

Calcular **IBS e CBS nos pedidos de venda** permite ao representante explicar o preço e ajustar a quantidade ao orçamento da loja durante a visita.

<figure>
  <img src="{{ page.thumbnail | relative_url }}" alt="{{ page.image_alt | escape }}" width="1730" height="909" fetchpriority="high">
</figure>

## O que são IBS e CBS?

A **CBS** é a Contribuição sobre Bens e Serviços. É federal e substitui o PIS e a Cofins a partir de março de 2027. O **IBS** é o Imposto sobre Bens e Serviços, compartilhado por estados, municípios e Distrito Federal. Ele vai substituir gradualmente o ICMS e o ISS.

Ambos incidem sobre o consumo. Duas mercadorias com o mesmo preço de tabela podem ter impostos diferentes se a legislação conceder redução para uma delas.

### Calcular, destacar e recolher são etapas diferentes

<ol class="etapas-fiscais" aria-label="Do pedido ao recolhimento">
  <li><strong>Calcular</strong> O sistema aplica as alíquotas à base de cada item para chegar ao valor dos tributos.</li>
  <li><strong>Destacar</strong> O emissor informa os tributos na nota fiscal conforme as exigências da operação.</li>
  <li><strong>Recolher</strong> É pagar o tributo devido ao Fisco. Créditos e antecipações podem alterar o saldo.</li>
</ol>

O PDF do pedido registra o acordo comercial. Ele não substitui a nota fiscal nem comprova o recolhimento.

## O que muda entre janeiro e março de 2027?

A partir de **1º de janeiro de 2027**, as empresas obrigadas a destacar IBS e CBS devem informar as alíquotas de 2027, com os redutores aplicáveis à operação. Até **28 de fevereiro**, esses valores servem para testar a emissão, sem incidência ou recolhimento de IBS e CBS. O destaque de teste, por si só, não aumenta o valor das parcelas do cliente. [Comunicado conjunto da Receita Federal e do Comitê Gestor do IBS](https://www.gov.br/fazenda/pt-br/canais_atendimento/imprensa/notas-conjuntas/comite-gestor-do-IBS-e-receita-federal-emitem-comunicado-conjunto-sobre-adiamento-da-reforma-tributaria)

Veja como fica uma venda sujeita às alíquotas gerais do regime regular em 2027.

| Regra | Janeiro e fevereiro | De março a dezembro |
| --- | --- | --- |
| IBS e CBS | Destaque em teste | Cobrança efetiva |
| CBS | 10,4% | **10,4%** |
| IBS | 0,1% | **0,05%** estadual e **0,05%** municipal |
| PIS e Cofins | Em vigor | Substituídos pela CBS |
| ICMS e ISS | Em vigor | Seguem em vigor |
{: .comparativo-tributos }

Em 2026, as alíquotas de teste do regime regular são de 0,9% para a CBS e de 0,1% para o IBS estadual. A dispensa de recolhimento depende do cumprimento das obrigações acessórias, como informar os tributos nos documentos fiscais exigidos. Essas alíquotas de teste não se aplicam às operações dos optantes pelo Simples Nacional.

Para conferir a transição, consulte os [artigos 343 a 348 da Lei Complementar nº 214/2025](https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214compilado.htm) e a [nota da Procuradoria-Geral da Fazenda Nacional sobre o novo calendário](https://www.gov.br/fazenda/pt-br/canais_atendimento/imprensa/notas-a-imprensa/2026/dezembro/pgfn-reafirma-seguranca-juridica-e-pleno-cumprimento-da-decisao-do-stf-sobre-o-cronograma-da-reforma-tributaria-do-consumo).

Por que aparecem dois percentuais para a CBS? Em dezembro de 2026, o Senado [aprovou a alíquota de referência](https://www12.senado.leg.br/noticias/materias/2026/12/09/senado-fixa-em-10-5-a-aliquota-de-referencia-da-cbs-novo-tributo-para-2027) de **10,5%**, fixada pela [Resolução nº 61/2026](https://legis.senado.leg.br/norma/44612226/publicacao/44616287). A redução transitória de 0,1 ponto percentual leva a alíquota-padrão da CBS a **10,4%** em 2027. Com o IBS de 0,1%, os dois tributos somam 10,5% na regra geral.

As regras de IPI vigentes em 2026 continuam até 28 de fevereiro de 2027. De 2029 a 2032, o IBS ganha espaço à medida que o ICMS e o ISS diminuem. A [transição para o novo modelo](https://www.gov.br/fazenda/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria/perguntas-e-respostas/) se completa em 2033.

## Quais empresas precisam se adaptar?

Para o representante comercial que atende várias indústrias, vale conferir o regime de cada empresa que fatura os pedidos.

- **Lucro Real.** Em regra, a empresa segue o regime regular de IBS e CBS. A gestão deve revisar preços de compra, créditos e margem por produto.
- **Lucro Presumido.** Também segue, em regra, o regime regular. Os percentuais de presunção usados no Imposto de Renda não determinam as alíquotas sobre a venda.
- **Simples Nacional tradicional.** A empresa recolhe os tributos pelo Documento de Arrecadação do Simples Nacional (DAS). Para quem não optou pelo regime regular de IBS e CBS, o destaque passa a ser obrigatório em 1º de março de 2027, conforme o [cronograma da Receita Federal](https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria-do-consumo/orientacoes-da-reforma-tributaria/cronograma).
- **Simples Nacional híbrido.** A empresa permanece no Simples para os demais tributos e opta pela apuração regular de IBS e CBS, fora do DAS. A [Receita Federal explica como funciona essa opção](https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/setembro/simples-nacional-2027-entenda-os-novos-prazos-e-faca-sua-escolha-com-consciencia-e-tranquilidade/).
- **MEI.** O microempreendedor individual mantém o tratamento próprio, com recolhimento mensal fixo pelo DAS.

## Como ficam os valores dos pedidos de venda?

Na loja, as dez caixas somam **R$ 1.000,00 de base tributável**. A simulação considera uma venda do regime regular a partir de **1º de março de 2027**, com as alíquotas gerais e sem frete, descontos, outros impostos ou juros.

O cálculo é feito “por fora”, pois IBS e CBS não integram a própria base. Compare os valores mudando a quantidade de caixas.

{% include exemplo-ibs-cbs.html %}

Com dez caixas, as duas parcelas de **R$ 552,50** ultrapassam o limite da compradora em R$ 2,50 cada. Se ela preferir levar nove, o total cai para R$ 994,50, em duas parcelas de R$ 497,25. O vendedor pode oferecer essa alternativa antes de negociar um desconto.

**Isso significa aumentar a tabela atual em 10,5%?** Não. O preço de hoje pode incorporar PIS e Cofins, que dão lugar à CBS, e outros valores fora da base de cálculo. Distribuidores e atacadistas devem rever custo, créditos, tributos e margem por produto.

Deixe claro para o vendedor o que está incluído na tabela. Se a empresa já apresenta a caixa do exemplo pelo preço final de **R$ 110,50**, somar os impostos novamente cobraria o mesmo valor duas vezes.

<aside class="aviso-fiscal"><strong>Valide a parametrização com o contador.</strong> Confirme o regime da empresa, a classificação dos produtos, a base e as alíquotas de cada operação. Existem reduções, alíquotas zero e tratamentos específicos.</aside>

## Como o Pedidos Móveis já atende à Reforma Tributária

No **Pedidos Móveis**, a ativação do cálculo é feita por empresa. Na versão 3.6.2, os vendedores das contas habilitadas já podem conferir os impostos desde a escolha dos itens até o pagamento.

### Configure as regras antes de a equipe sair para a rota

A empresa configura **perfis tributários** com as alíquotas e as reduções aplicáveis. Pode identificar a tributação pelo produto ou pelo código da Nomenclatura Comum do Mercosul (NCM) e vincular o perfil à operação de venda.

Isso permite agrupar mercadorias com a mesma regra e tratar exceções por produto. O representante seleciona a operação sem precisar memorizar percentuais.

### Mostre o efeito de cada mudança no carrinho

O aplicativo calcula automaticamente **IBS estadual, IBS municipal e CBS por item**, considerando as reduções de alíquota e de base de cálculo configuradas. O vendedor vê os impostos durante a elaboração do pedido. Ao alterar a quantidade, conceder um desconto ou aplicar um acréscimo, pode conferir os totais atualizados com e sem impostos.

Na loja, o representante pode comparar as duas propostas e combinar os vencimentos. O resumo e o PDF mostram os impostos e os totais para a compradora conferir o acordo.

### Atenda offline e envie os valores ao ERP

Com os produtos, as operações e os perfis previamente sincronizados, o cálculo funciona [mesmo durante uma visita sem internet]({% post_url 2026-09-30-pedidos-venda-offline-dados-moveis %}). Se a empresa alterar uma regra, sincronize novamente antes de usá-la em campo.

Com a conexão restabelecida e a integração configurada, o Pedidos Móveis envia os valores tributários ao sistema de gestão (ERP). O escritório pode conferir o total negociado antes do faturamento, sem redigitar os impostos.

### Compare as vendas com o mesmo critério

No dashboard, o gestor alterna entre **Com impostos** e **Sem impostos** ao consultar pedidos realizados, faturados, histórico e ticket médio. Assim, consegue comparar o valor das mercadorias entre períodos sem que o IBS e a CBS influenciem essa leitura.

<figure class="telas-pedidos">
  <img src="{{ '/assets/images/ibs-cbs-totais-pedido.webp' | relative_url }}" alt="Pedido no Pedidos Móveis com R$ 80,00 em produtos, R$ 8,00 de IBS e CBS e total de R$ 88,00." width="704" height="452" loading="lazy" decoding="async">
  <img src="{{ '/assets/images/ibs-cbs-dashboard.webp' | relative_url }}" alt="Dashboard com a opção Sem impostos selecionada e R$ 80,00 em pedidos realizados." width="704" height="452" loading="lazy" decoding="async">
  <figcaption>Capturas da versão 3.6.2 em uma demonstração com alíquota fictícia de 10%. O pedido soma R$ 88,00 e o painel mostra R$ 80,00 sem os tributos.</figcaption>
</figure>

### O que foi desenvolvido para a versão 3.6.3?

<figure class="tela-alerta">
  <img src="{{ '/assets/images/ibs-cbs-alerta-produto-3-6-3.webp' | relative_url }}" alt="Alerta do Pedidos Móveis identifica um produto sem NCM informado e orienta a conferir o cadastro e atualizar IBS e CBS." width="972" height="812" loading="lazy" decoding="async">
  <figcaption>Prévia da versão 3.6.3 com dados de demonstração.</figcaption>
</figure>

Estas melhorias para revisar pedidos de venda com impostos são uma **prévia da versão 3.6.3**. Consulte a disponibilidade na loja do seu aparelho.

O alerta de produto sem cobertura tributária indica quando um item ficou fora do perfil da operação. Isso ajuda a distinguir um cadastro que precisa de revisão de uma alíquota zero prevista em lei.

Em caso de divergência de IBS ou CBS, o vendedor vê o produto e o motivo. **Ver no carrinho** filtra os itens que precisam de conferência, mesmo em um pedido com dezenas de linhas.

Depois de conferir os cadastros, use **Atualizar IBS/CBS** para recalcular os impostos do pedido. Se a tabela também mudou, conecte o aparelho à internet e escolha **Recarregar preços e impostos**. A atualização vale para todo o carrinho. Revise o total com o cliente e informe novamente os pagamentos antes de salvar.

## Como preparar sua equipe comercial para 2027

1. **Revise produtos e NCMs.** Comece pelos itens mais vendidos e inclua mercadorias com tratamento diferenciado.
2. **Confira os perfis com a contabilidade.** Valide os vínculos entre produtos, operações, alíquotas e reduções.
3. **Atualize as [tabelas de preços]({% post_url 2025-02-07-importancia-tabela-vendas %}).** Identifique o que já está incluído em cada valor.
4. **Valide a [integração com o ERP]({% post_url 2026-11-11-aplicativo-vendas-integrado-erp-cadastros %}).** Compare bases, impostos, totais e parcelas com o faturamento em ambiente de teste.
5. **Atualize o aplicativo** nos aparelhos dos vendedores e confira se o cálculo está habilitado para a empresa.
6. **Sincronize os dados** antes da primeira rota com as novas regras.
7. **Faça pedidos de teste.** Simule uma venda offline, altere uma quantidade, aplique um desconto e confira o PDF e o recebimento no ERP.
8. **[Treine a equipe comercial]({% post_url 2026-11-04-aplicativo-representantes-comerciais-treinar-equipe %}).** Peça a cada vendedor que explique ao comprador o valor das mercadorias, dos impostos e das parcelas.
{: .checklist-comercial }

Na conferência com o faturamento, consulte também a [Nota Técnica NF-e 2026.008 sobre o valor líquido dos produtos](https://www.nfe.fazenda.gov.br/PORTAL/exibirArquivo.aspx?AspxAutoDetectCookieSupport=1&amp;conteudo=rOcNQUi7Alw%3D). O Pedidos Móveis apoia a negociação. A contabilidade orienta a aplicação das regras e o sistema de emissão fiscal gera a nota.

Uma boa forma de testar o sistema é retomar um orçamento de fevereiro com fornecimento previsto para março. Confirme com a contabilidade qual regra se aplica à operação e compare o total no aplicativo e no ERP com o valor oferecido ao comprador.

## Perguntas frequentes sobre IBS e CBS em 2027

<div class="perguntas-tributos">
  {% for item in page.faq %}
  <details>
    <summary>{{ item.question | escape }}</summary>
    <p>{{ item.answer | escape }}</p>
  </details>
  {% endfor %}
</div>

## Prepare sua operação comercial para 1º de março de 2027

[Conheça o Pedidos Móveis](https://pedidosmoveis.com.br/) e veja como usar um aplicativo de pedidos com IBS e CBS na sua operação em 2027. Informe qual ERP você usa e traga um pedido com dois produtos, um desconto e pagamento parcelado para comparar os cenários de fevereiro e março.

[Agende uma demonstração](mailto:{{ site.email }}?subject=Demonstra%C3%A7%C3%A3o%20do%20Pedidos%20M%C3%B3veis%20com%20IBS%20e%20CBS){: .cta-demonstracao }
