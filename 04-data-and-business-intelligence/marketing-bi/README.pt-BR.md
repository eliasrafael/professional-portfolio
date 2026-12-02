# Marketing BI — análise de mídia paga e orgânica

[English](README.md) · [Español](README.es.md) · [Português](README.pt-BR.md) · [Portfolio](../../README.md)

## Visão geral

Case profissional anonimizado sobre a organização de dados diários de mídia paga e orgânica para relatórios de negócio. As duas bases originais foram inspecionadas em modo somente leitura: metadados e cabeçalhos selecionados confirmam fatos diários, dimensões de campanhas e perfis, objetivos, indicadores e logs de execução. Nenhuma linha de produção foi copiada.

## Problema de negócio

O negócio precisava de indicadores comparáveis, granularidade consistente, visibilidade de metas e uma forma controlada de diagnosticar cargas incompletas ou com falha. Métricas pagas e orgânicas têm significados distintos e não devem ser somadas indiscriminadamente.

## Minha atuação

Minha contribuição abrange integração, automação, modelagem de dados, relatórios e validação operacional com engenharia assistida por IA. A descrição definitiva das responsabilidades individuais permanece sujeita à revisão do proprietário.

## Solução e arquitetura

O contexto do projeto descreve ingestão diária via n8n das APIs de Meta Ads e Instagram/Facebook orgânico, bases de relatórios no Google Sheets, apoio do Supabase e relatórios no Looker Studio. Nesta revisão, verificamos diretamente apenas as estruturas das planilhas; execuções, configuração do banco e dashboard ao vivo não foram inspecionados independentemente.

## Qualidade dos dados e decisões

O esquema revisado contém chaves diárias, status de execução, contagem de registros rejeitados e indicadores de meta e realizado. A demo independente ilustra deduplicação, rejeição de linhas inválidas, bloqueio de chaves conflitantes, razões ponderadas e metas ausentes ou iguais a zero. Não se afirma que essas regras sejam a implementação original.

## Resultado verificado

O resultado verificado é um par de bases estruturadas com fatos, dimensões e logs de mídia paga e orgânica. Não são afirmados números de clientes, ganhos de desempenho, percentuais de completude ou garantias de serviço.

## Demonstração independente

A nova demo de navegador utiliza campanhas e perfis fictícios. Abra demo/index.html localmente após baixar a pasta demo; não requer credenciais, rede ou APIs. É independente do fluxo de produção. As verificações de lógica foram executadas em ambiente JavaScript isolado; teste visual no navegador e execução via Node CLI permanecem pendentes.

## Situação, segurança e limitações

Não houve acesso ao n8n, Supabase ou Looker Studio ao vivo. Não foram incluídas alterações de produção, exportações, capturas ou registros reais. Case pendente de revisão do proprietário e da autorização final de privacidade e publicação.

[Architecture](architecture.md) · [Data contract](data-contract.md) · [Demo and tests](demo/README.md)
