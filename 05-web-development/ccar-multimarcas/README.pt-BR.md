# CCar Multimarcas — Desenvolvimento original e evolução contínua

[English](README.md) · [Español](README.es.md) · [Português](README.pt-BR.md) · [Projetos web selecionados](../website-projects/README.pt-BR.md)

[Site](https://ccarmulti.com.br/)

**Este site contratado permanece sob minha administração de hospedagem. A entrega original é distinta do próximo ciclo de modernização.**

## Escopo do projeto

Site de estoque automotivo com integração externa de dados. A página inicial pública recuperada contém pesquisa, listagens, fotos, detalhes dos modelos e preços.

## Minha contribuição

Criei o layout e desenvolvi o site completo, incluindo o consumo dos dados de veículos recebidos em JSON do sistema de estoque utilizado pelo cliente. O cliente cadastra os veículos no sistema externo e o site exibe as informações integradas.

## Evidências e limites

A página pública foi recuperada de um rastreamento em cache na revisão de 2 de dezembro de 2026. Isso sustenta a apresentação visível do estoque, não a precisão atual dos veículos, a frequência de sincronização, os detalhes internos da integração ou a disponibilidade.

A autoria e o escopo foram confirmados pelo desenvolvedor. Código original, versões das tecnologias, datas e direitos de publicação dos clientes ainda não foram revisados independentemente. Não são reproduzidos código-fonte, credenciais ou dados de clientes.

## Evidência visual — site original

![CCar Multimarcas — Captura da página completa](screenshots/homepage.webp)

*Captura completa fornecida em 2 de dezembro de 2026, convertida para WebP. Revisão privada; direitos e privacidade devem ser validados antes da publicação.*

A captura completa apresenta cards de veículos em destaque com fotos, modelo, ano, cor, preço e links de detalhes, navegação por marca, contato e mapa. Os veículos e preços históricos não são ofertas atuais; a imagem não comprova atualização do estoque nem funcionamento dos links.

Captura original de página completa fornecida pelo desenvolvedor em 2 de dezembro de 2026. Imagem pendente de anexação; sem capturas fabricadas. Revisão de direitos e privacidade ainda necessária.

## Roadmap individual de modernização

1. Inventário somente leitura do código, CMS, dependências, integrações e hospedagem; documentar baseline e riscos.
2. Criar repositório privado de código separado quando disponível e autorizado, excluir segredos, mídia e dumps de banco, e estabelecer homologação isolada com backup e recuperação verificados.
3. Avaliar compatibilidade com Rafinha Digital Dashboard Next; instalar e configurar somente após confirmar WordPress, direitos e validações de homologação.
4. Auditar SEO técnico (metadados, canônicas, sitemap, robots, schema, links e alt de imagens), acessibilidade, responsividade, desempenho e segurança.
5. Implementar melhorias delimitadas em branches, validar em homologação, revisar e autorizar publicação seletiva em produção.
6. Documentar evidências reais de antes/depois, validações e contribuições individuais; acrescentar capturas originais autorizadas.

Preservar a integração de estoque. Inspecionar schema JSON real, atualização e falhas; testar mapeamento, duplicidades, campos ausentes, estoque desatualizado e fallback com fixtures sintéticas antes de alterar o feed.

Todas as etapas são futuras, não realizadas. Não são afirmadas instalação do plugin, auditoria SEO ou alterações produtivas deste ciclo.

[Roadmap individual](modernization-roadmap.md) · [Case Rafinha Digital Dashboard](../../01-software-engineering/wordpress-dashboard/README.pt-BR.md)

[JSON integration architecture](architecture.md)

