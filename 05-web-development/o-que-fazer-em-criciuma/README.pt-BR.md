# O que fazer em Criciúma — desenvolvimento web original e evolução WordPress

[English](README.md) · [Español](README.es.md) · [Português](README.pt-BR.md) · [Portfolio](../../README.md)

**Portal original criado, diagramado e programado por mim; modernização posterior assistida por IA preparada em homologação, publicação pendente.**

## Visão geral

Portal próprio de turismo e gastronomia local que concebi, desenvolvi e programei, com pontos turísticos, rankings de restaurantes e informações sobre o destino. O case abrange a criação original e a posterior modernização assistida por IA, melhorias de SEO técnico e preparação de publicação controlada.

## Preview do projeto

![O que fazer em Criciúma — página inicial completa](screenshots/homepage.webp)

Captura da página inicial pública fornecida em 2 de dezembro de 2026, mostrando a estrutura visual, destinos turísticos, mapa e rankings gastronômicos. Representa o site existente, não comprova a publicação da modernização preparada em homologação.

## Problema de negócio

Um site legado contém código próprio, componentes de terceiros, layouts Elementor armazenados no banco, mídia e registros de visitantes. Copiar todo o banco de homologação sobre a produção poderia causar perda de dados operacionais e introduzir configurações específicas do ambiente.

## Minha atuação

Criei o site original integralmente, incluindo o layout e a programação, antes de incorporar o desenvolvimento assistido por IA. Posteriormente, passei a utilizar IA para finalizar melhorias, investigar problemas técnicos, aprimorar o SEO e planejar a publicação controlada. Mantenho a responsabilidade pelas decisões técnicas, revisão e aprovação de mudanças em produção.

## Implementação

O repositório original contém tema filho, mu-plugins próprios, scripts PHP e Python de manutenção e validação, script JavaScript de auditoria responsiva e workflows GitHub Actions. As alterações registradas em novembro de 2026 incluem correção de referências de marca legadas, títulos e descrições, imagens sociais, metadados turísticos, limpeza de templates e configuração de fontes/cache. As verificações de SEO abrangem metadados renderizados, dados estruturados, URLs canônicas, sitemap, indexabilidade, textos alternativos e links internos.

## Arquitetura e estratégia de publicação

Produção, homologação e controle de versão possuem responsabilidades distintas. Git mantém código e mudanças reproduzíveis; layouts Elementor e determinadas configurações residem no banco WordPress. O manifesto permite alterações em 21 objetos selecionados de conteúdo/configuração e transições para rascunho de 22 templates legados. Outros três templates exigem revisão separada. Chaves selecionadas de opções SEO/PWA podem ser promovidas; estatísticas de visitantes, usuários, comentários, formulários, configurações alheias, caches gerados e a substituição integral do banco de produção ficam excluídos. A ferramenta PHP define exportação, validação somente leitura e aplicação protegida. Python valida o manifesto contra snapshots dos ambientes. Reescrita de URLs e validação JSON/serialização fazem parte do desenho da publicação.

## Validação e confiabilidade

Em 18 de novembro de 2026, o GitHub registra auditorias de pré-publicação somente leitura, verificações de sitemap e uma simulação seletiva bem-sucedida após uma tentativa anterior com falha. Um plano histórico registra dez URLs essenciais com HTTP 200 e homologação visual anterior em 12 cenários desktop/mobile. Entretanto, a auditoria responsiva versionada registra posteriormente 11 respostas HTTP 429 em 12 cenários e três imagens quebradas na única página HTTP 200. CI bem-sucedido não significa aprovação de todas as verificações de navegador. Nova validação visual e HTTP é necessária antes da publicação.

## Resultados e próximo marco

O resultado demonstrado é a modernização versionada e um mecanismo seletivo de publicação com proteções documentadas. O manifesto inspecionado é um candidato, não uma implantação em produção autorizada. Confirmar backup recente recuperável, revisar divergências de conteúdo, repetir validações visual/SEO e obter aprovação humana antes de aplicar alterações. Não são afirmados ganhos de tráfego, posicionamento ou desempenho.

## Evolução do produto — roadmap futuro

- Avaliar monetização com Google AdSense, requisitos de admissão, consentimento, posicionamento dos anúncios e impacto no desempenho.
- Criar ranking dinâmico de popularidade a partir de visualizações agregadas próprias e interações relevantes, com períodos definidos e filtros por categoria.
- Explorar rankings de qualidade separados, com avaliações moderadas dos visitantes e critérios transparentes. Avaliar APIs externas oficiais somente se termos, atribuição, limites de armazenamento e custos permitirem o uso pretendido.
- Automatizar atualizações periódicas, validação, controles contra abuso e fallback para o último ranking válido. Separar posições patrocinadas dos resultados orgânicos.

São melhorias planejadas, não funcionalidades implementadas nem receitas comprovadas. A prioridade é concluir a publicação da versão atual.

[Architecture](architecture.md) · [Validation evidence](validation.md)
