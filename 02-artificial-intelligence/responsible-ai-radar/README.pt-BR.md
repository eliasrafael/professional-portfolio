# Responsible AI Radar — avaliação de IA baseada em evidências

[English](README.md) · [Español](README.es.md) · [Português](README.pt-BR.md) · [Portfolio](../../README.md)

**Em desenvolvimento — definição de produto, desenho de avaliações e arquitetura; implementação pendente.**

## Visão geral

Iniciativa de produto própria para apoiar equipes na avaliação de sistemas e casos de uso de IA por meio de perguntas estruturadas, classificação de riscos, evidências rastreáveis e recomendações priorizadas. O objetivo é apoiar decisões humanas, não certificar conformidade jurídica.

## Problema de negócio

A adoção de IA pode avançar mais rapidamente que a capacidade de identificar riscos de forma consistente. Checklists dispersos e avaliações não estruturadas dificultam reproduzir decisões, explicar achados e priorizar ações.

## Minha atuação

Conduzo a definição do produto, as decisões técnicas, a especificação e a revisão, utilizando IA como assistente de engenharia. Os documentos originais identificam o proprietário do projeto como responsável pela aprovação técnica. A revisão independente assistida por IA é separada da elaboração; a responsabilidade final permanece humana.

## Escopo do produto

O PRD v0.2 define uma avaliação guiada de um sistema ou caso de uso de IA. Seis dimensões iniciais: privacidade, segurança, transparência, viés, supervisão humana e conformidade. A saída prevista inclui riscos, criticidade, evidências, recomendações e plano de ação. O executor inicial tem recorte menor: um piloto de privacidade. As especificações do fluxo de produto e da rubrica de privacidade permanecem em rascunho.

## Arquitetura e decisões

O desenho aprovado separa preparação do dataset, coordenação da execução, avaliação/consolidação e evidências/relatórios em um único pacote modular. Python >= 3.13 é o contrato de compatibilidade aprovado, com Python 3.14 como linha inicial de desenvolvimento; a compatibilidade ainda precisa ser demonstrada. Estão previstos CLI fina e composition root. O ADR-002 define avaliação evidence-first: contratos explícitos de resultado, avaliador/crítico separado, verificações determinísticas e governança humana. Bibliotecas concretas, modelo/provedor, persistência durável e implantação permanecem em aberto.

## Avaliação e segurança

O dataset documental de Privacidade v0.1 contém 19 cenários sintéticos, incluindo informação insuficiente, evidências sem respaldo, entradas contraditórias e rejeição de saídas candidatas. Define comportamentos esperados e proibidos, sem exigir redação literal. A especificação aprovada distingue validação estrutural, verificações determinísticas, avaliação semântica e revisão humana. Erros técnicos e casos não avaliados não devem ser interpretados como aprovação.

## Metodologia de engenharia

O repositório contém PRD, especificações, design técnico, decisões arquiteturais, achados de revisão, estratégia de testes e acompanhamento de progresso versionados. São utilizadas mudanças com escopo limitado, revisão independente assistida por IA e aprovação humana explícita antes do merge. A implementação depende de decisões resolvidas, não do volume de código gerado por IA.

## Evidências e situação atual

A branch principal contém a definição do produto, três especificações, TDD-001, ADR-001, ADR-002 e o dataset sintético de privacidade. A especificação do executor e as decisões arquiteturais estão aprovadas; a primeira fatia de planejamento da Fase 0 está encerrada. Os diretórios de código e testes contêm arquivos de reserva, não uma aplicação executável. Existem decisões adicionais propostas e não integradas. Não foi demonstrada execução de evals, benchmark de modelos, implantação em produção ou certificação de conformidade. É um case de arquitetura e metodologia, não um produto finalizado.

## Próximo marco

Resolver as decisões pendentes da fundação, implementar o executor no recorte aprovado e executar o contrato de avaliação sobre o piloto sintético. Registrar resultados reais de testes e compatibilidade antes de afirmar capacidades de execução.

[Architecture](architecture.md) · [Engineering and evaluation evidence](engineering-evidence.md)
