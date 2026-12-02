# Bela — orquestração de agentes e automação de conteúdo

[English](README.md) · [Español](README.es.md) · [Português](README.pt-BR.md) · [Portfolio](../../README.md)

**Em desenvolvimento — infraestrutura de agentes operacional em verificações históricas; estabilização ponta a ponta pendente.**

## Visão geral

A Bela é um projeto de coordenação de pesquisa assistida por IA, preparação de conteúdo, revisão editorial e workflows operacionais. Combina OpenClaw para coordenação de agentes, n8n para integrações e execução determinística de workflows, e Supabase para dados operacionais e rastreabilidade. O objetivo é transformar interações isoladas com modelos em um processo controlado e repetível.

## Minha atuação

Conduzo a arquitetura, decisões de configuração, planejamento de integrações, diagnóstico operacional e aprovação de mudanças, com implementação e revisão assistidas por IA. Priorizo autonomia delimitada, evidências e controle humano, em vez de execução irrestrita por agentes.

## Arquitetura

A Bela atua como coordenadora. Os papéis lógicos documentados abrangem pesquisa, conteúdo, revisão editorial e operação. As responsabilidades operacionais incluem publicação, métricas e infraestrutura. São responsabilidades, não uma afirmação de que cada persona nomeada seja um agente independente implantado. O ciclo previsto conecta pesquisa, conteúdo, revisão, aprovação, execução e feedback.

## Integrações e persistência

Os relatórios históricos descrevem workflows n8n para descoberta, preparação de conteúdo, geração de mídia, publicação e métricas. OpenClaw realiza trabalho assistido por modelos; n8n executa chamadas explícitas a APIs e tarefas agendadas; Supabase é a camada de persistência de conteúdo, execuções, auditoria e custos. A geração de mídia foi registrada como validada em junho de 2026. O pipeline de produção completo e todos os canais de publicação não foram verificados independentemente.

## Segurança e operação

A abordagem utiliza workspaces isolados, permissões delimitadas de ferramentas, roteamento explícito, aprovação de ações sensíveis e diagnóstico somente leitura antes de mudanças. Auditorias históricas identificaram timeouts do executor e pressão sobre recursos. Uma fase posterior de manutenção foi interrompida pela falta de backup verificável. Interromper, em vez de ampliar privilégios ou prosseguir sem recuperação confiável, foi uma decisão operacional deliberada.

## Evidências e situação

Relatórios operacionais de outubro de 2026 registram verificações bem-sucedidas do gateway e de resposta direta do agente. Registros de novembro descrevem inventário e diagnóstico somente leitura, com manutenção bloqueada por requisitos de backup e confiabilidade. São registros históricos, não uma nova inspeção da infraestrutura ativa. Modelo conceitual de dados e governança documentados não significam que todos os contratos estejam fisicamente implementados.

## Próximo marco

Estabilizar o runtime e verificar backups recuperáveis, permissões e workflows ponta a ponta antes de ampliar autonomia. O MVP de afiliados e automação de vídeo são extensões planejadas. A liberação de acesso a uma API não demonstra integração validada; o roadmap de vídeo diferencia pesquisa, pilotos isolados e aprovação de implantação.

[Architecture](architecture.md) · [Engineering and operational evidence](engineering-evidence.md)
