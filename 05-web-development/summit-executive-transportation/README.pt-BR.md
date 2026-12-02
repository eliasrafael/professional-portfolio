# Summit Executive Transportation — aquisição confiável e mensuração de conversões

[English](README.md) · [Español](README.es.md) · [Português](README.pt-BR.md) · [Portfolio](../../README.md)

> Rascunho privado do portfólio. A identificação do cliente, imagens do site e publicação externa exigem autorização do cliente. Evidências históricas até 13 de novembro de 2026; sem novo teste em produção.

## Contexto e problema de negócio

Um site norte-americano de transporte executivo precisava de solicitações de reserva mais confiáveis, melhor experiência mobile, SEO técnico, governança do código e mensuração de conversões. Uma cópia pública anterior foi recuperada e versionada no Git; trata-se da modernização de um site existente, não de uma atribuição de autoria do layout original.

## Minha atuação

Conduzi análise técnica, desenho de integrações, implementação e validação com engenharia assistida por IA e supervisão humana. Minha contribuição abrangeu recuperação e versionamento do código, ajustes responsivos, confiabilidade do formulário, instrumentação analítica, consentimento, empacotamento e documentação operacional. A gestão das campanhas e os resultados comerciais ficam fora deste case.

## Solução

O site estático em HTML/CSS/JavaScript foi mantido por branches e pull requests no Git. O formulário migrou de um provedor externo com falhas para o Formspree. O envio assíncrono distingue aceite, rejeição, limitação de requisições e incerteza; evita duplicidades durante um ciclo pendente e ignora respostas tardias após o timeout. Somente uma resposta aceita pelo provedor gera o evento de conversão, cujo payload não contém informações do passageiro. O POST nativo permanece como alternativa quando JavaScript não está disponível.

## Arquitetura e mensuração

O formulário envia os dados ao provedor; o aceite confirmado gera um evento por ciclo bem-sucedido. O Google Tag Manager encaminha o evento ao GA4 e Google Ads, sujeito à configuração de consentimento aplicável. Cliques em telefone e e-mail são interações distintas, não comprovam chamada concluída nem reserva. Os registros históricos descrevem uma configuração separada de conversão de chamadas qualificadas, sem chamadas atribuídas a anúncios verificadas. Cloudflare Workers serve os arquivos estáticos, com publicação manual separada do GitHub e GTM. Consulte o documento de arquitetura.

## Privacidade, SEO e usabilidade

O carregador de consentimento condiciona scripts opcionais de analytics e publicidade à escolha afirmativa, evita converter consentimento anterior exclusivamente analítico em publicitário e permite recusa e revogação. O código e as evidências de CI sustentam a implementação; não equivalem a certificação jurídica nem à verificação independente da configuração ativa do GTM. Foram tratados layout responsivo, foco pelo teclado e feedback de status. O SEO técnico incluiu canonical, robots.txt e sitemap.xml, sem afirmar ganhos de posicionamento ou envio do sitemap.

## Decisões de engenharia e tratamento de falhas

O aceite do provedor é o limite de conversão, não um parâmetro de URL ou clique no botão. Diferenciamos rejeição definitiva de timeout ou falha de servidor com resultado incerto, preservando os dados do formulário nesses estados. O ZIP do site, a publicação do GTM e o deploy da hospedagem ficam separados, permitindo revisão e rollback coordenado. O evento de mensuração não inclui campos pessoais da reserva.

## Validação e resultados

A documentação histórica registra um envio real autorizado com confirmação e notificação por e-mail em 30 de outubro de 2026, eventos de teste do GA4 e Google Ads e instrumentação publicada no GTM. O GitHub Actions registra em 13 de novembro de 2026 verificações bem-sucedidas de sintaxe JavaScript, templates de consentimento, empacotamento e uma verificação separada de marcadores de implantação pública do site atualizado. São resultados de engenharia, não de atribuição ou desempenho publicitário. A verificação obteve seis arquivos públicos e checou marcadores, não igualdade binária como critério de aprovação. Não foram feitos novos envios ou testes de anúncios em produção para este portfólio.

## Limitações e publicação

Não são afirmados CPL, ROAS, receita, aumento de leads, posicionamento SEO ou resultado de chamadas elegíveis. A configuração atual de consentimento no GTM, a aprovação jurídica da política de novembro e a atribuição real não foram verificadas independentemente. Código original, IDs de contas, endpoint do formulário, identificadores de rastreamento, registros de clientes e documentação operacional privada estão excluídos. Duas capturas selecionadas pelo proprietário foram incluídas para revisão privada: a página inicial pública original e uma prévia do Tag Manager com identificadores de mensuração ocultados. A página inicial preserva os contatos comerciais, depoimentos e retrato exibidos publicamente no site; os direitos de publicação e a revisão de privacidade permanecem pendentes. A publicação continua bloqueada até autorização do cliente e revisão final.

## Stack

HTML · CSS · JavaScript · Git/GitHub · GitHub Actions · Cloudflare Workers Static Assets · Formspree · GTM · GA4 · Google Ads · technical SEO

[Architecture](architecture.md) · [Validation](validation.md) · [Evidências visuais](screenshots/README.pt-BR.md)

## Evidências visuais

[Site — página inicial desktop](screenshots/README.pt-BR.md)

[![Google Tag Manager — prévia](screenshots/tag-manager-preview.png)](screenshots/README.pt-BR.md)

A captura mostra tags Google detectadas, tags de inicialização/consentimento disparadas e tags relacionadas a conversões que não dispararam no evento exibido. Ilustra a configuração e o estado da prévia, não a entrega bem-sucedida de conversões nem conformidade jurídica.
