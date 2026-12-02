# BI de Marketing & Automação de Dados — da API ao indicador confiável

[English](README.md) · [Español](README.es.md) · [Português](README.pt-BR.md) · [Portfolio](../../README.md)

**Case profissional real anonimizado: integração, orquestração, validação e observabilidade.**

## Visão geral

O projeto nasceu da necessidade de acompanhar mídia paga, conteúdo orgânico e aquisição digital sem conferências manuais entre plataformas. O relatório de agosto de 2026 documenta um ecossistema de dados de ponta a ponta. Em dezembro de 2026, a revisão em modo somente leitura das duas planilhas de relatórios confirmou diretamente a existência de fatos diários, dimensões de campanhas, contas e perfis, objetivos, métricas, campos de agregação e logs de execução. Nenhuma linha de produção foi copiada.

## Problema de negócio

Fontes fragmentadas e granularidades diferentes traziam riscos de duplicidade e cálculo incorreto. O objetivo era entregar indicadores comparáveis e diferentes níveis de análise, preservando o significado de cada métrica.

## Minha atuação

Conduzi tecnicamente o trabalho desde o levantamento de necessidades e desenho da solução até a integração, implementação, testes, investigação de incidentes, validação com o usuário e evolução operacional recorrente. A IA apoiou análise, implementação, revisão e documentação; decisões, validação dos números e responsabilidade pela entrega permaneceram humanas. A descrição se baseia no relatório de agosto e foi aprovada pelo proprietário do portfólio.

## Solução e arquitetura

A arquitetura histórica separava coleta, orquestração, tratamento, persistência e consumo. As fontes incluíam Meta Marketing API, dados orgânicos, Google Ads e GA4; n8n organizava workflows, configuração global, janelas configuráveis de carga e rotinas diárias; o tratamento abrangia normalização, regras de negócio, deduplicação e consolidação; Google Sheets atendia ao consumo operacional e Supabase à persistência de maior volume; Looker Studio entregava visões executivas e analíticas. Esse é o escopo documentado em agosto de 2026, não uma afirmação de que todas as fontes continuam ativas. Nesta revisão, inspecionamos diretamente somente as estruturas das planilhas de mídia paga e orgânica.

Separar processamento, armazenamento e visualização facilitou isolar falhas, reprocessar dados e evoluir camadas individuais sem reconstruir o ecossistema inteiro.

[Architecture](architecture.md)

## Projeto real — evidências visuais históricas

O relatório de agosto de 2026 descreve 30 workflows publicados naquele momento. Uma captura histórica apresenta exemplos da orquestração modular; o relatório original também mostra cinco visões analíticas. São capturas históricas autênticas com nomes, logotipos e rótulos identificadores ocultados ou substituídos por rótulos genéricos quando aplicável. Os indicadores financeiros e de desempenho históricos e os gráficos reais foram preservados, não são sintéticos. O proprietário aprovou esta versão para revisão privada; a autorização para divulgar publicamente esses indicadores comerciais ainda não foi verificada. A quantidade de workflows é histórica, não um inventário atual.

![Orquestração modular de workflows](screenshots/01-workflow-orchestration.png)

*Módulos independentes de coleta e estado de publicação.*

| Meta Ads — visão executiva | Orgânico — visão executiva |
|---|---|
| ![Meta Ads — visão executiva](screenshots/02-paid-executive.png) | ![Orgânico — visão executiva](screenshots/03-organic-executive.png) |
| Entrega, tráfego, conversão, eficiência, investimento e análises temporais e por área. | Seguidores, alcance, impressões, engajamento, formatos e evolução diária e mensal. |

- **Insights e oportunidades:** Destaca escala, eficiência e oportunidades de otimização.
- **Público e distribuição:** Compara conversão por idade, gênero, localização, posicionamento e dispositivo.
- **Conteúdos e publicações:** Relaciona volume de publicações, alcance, engajamento, categorias e formatos.

[Abrir a galeria completa com seis capturas históricas](screenshots/README.pt-BR.md)

## Engenharia na prática — quando algo falhou

- **Limites e volume:** Erros HTTP 429, respostas extensas e limites de células exigiram janelas menores, redução de carga e separação de destinos.
- **Autenticação:** Tokens expirados interromperam coletas; o diagnóstico focou no ponto de falha e na validação de credenciais.
- **Reprocessamento:** Execuções interrompidas foram retomadas por etapas, preservando o trabalho válido e evitando duplicidades.
- **Consistência:** Métricas foram confrontadas com as plataformas de origem; regras de soma, último valor e cálculo receberam tratamento explícito.

## Qualidade dos dados

O esquema atual confirma chaves diárias, status de execução, contagem de registros rejeitados e indicadores de meta e realizado. A demo offline ilustra deduplicação, rejeição de registros inválidos, bloqueio de chaves conflitantes, razões ponderadas e metas ausentes ou iguais a zero. São exemplos independentes, não cópias dos workflows de produção.

[Data contract](data-contract.md)

## Resultado documentado

O relatório histórico registra coletas recorrentes e históricas, regras de negócio documentadas, relatórios executivos e analíticos e validação entre fonte, base consolidada e visualização final. A revisão de dezembro confirma que as estruturas de relatórios continuam existentes; quantidade atual de workflows, ativação das fontes, disponibilidade dos painéis e exatidão dos dados não foram verificadas independentemente. A galeria preserva indicadores históricos do relatório fornecido, não revalidados independentemente; não são afirmadas melhorias de negócio não medidas.

## Demonstração independente

Uma demo independente e offline em HTML/CSS/JavaScript utiliza campanhas e perfis totalmente fictícios. Abra demo/index.html localmente após baixar a pasta demo. Não requer credenciais, rede ou APIs. Onze verificações de lógica passaram em ambiente JavaScript isolado; teste visual e interativo no navegador e execução via Node CLI permanecem pendentes.

[Demo and tests](demo/README.md)

## Situação, segurança e limitações

Não houve acesso ao n8n, Supabase ou Looker Studio ao vivo nesta revisão. O PDF original, capturas sem ocultação, nomes de clientes, identificadores, exportações e workflows de produção estão excluídos. O proprietário aprovou a integração privada em 2 de dezembro de 2026. BLOQUEIO DE PUBLICAÇÃO: verificar autorização para divulgar os indicadores comerciais históricos e o risco residual de reidentificação. Se a autorização não for comprovada, substituir por visualizações sintéticas e remover material restrito de todo o histórico Git publicamente acessível antes de publicar.
