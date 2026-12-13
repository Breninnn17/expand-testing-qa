# Expand Testing - Quality Assurance | Regression Testing

Projeto de garantia de qualidade voltado à confiabilidade de interfaces dinâmicas e à prevenção de regressões. O problema investigado é como validar resultados que dependem de tempo, mudanças de estado e dados variáveis sem produzir automações frágeis.

## Objetivo e sistema testado
Validar comportamentos observáveis, identificar riscos e definir quando automatizar ou investigar manualmente. A plataforma [Expand Testing](https://practice.expandtesting.com/) reúne exemplos independentes de UI e HTTP; não é um produto comercial integrado.

## Escopo e cobertura
| Área | BDD | Automatizados |
|---|---:|---:|
| Carregamento dinâmico | 2 | 2 |
| Controles dinâmicos | 4 | 4 |
| Tabela dinâmica | 2 | 2 |
| Formulário | 4 | 4 |
| Investigação exploratória | 2 | 0 |
| Total | 14 | 12 |

## Estratégia de testes
Priorizar resultados assíncronos e consistência de dados. Utilizar espera por condição do Cypress, localizar colunas pelo nome e evitar esperas fixas e retries que escondam instabilidade. Manter investigação temporal como sessão exploratória. Validar campos obrigatórios sem presumir regras não documentadas.

## Riscos identificados
R01: resultado assíncrono ausente; R02: controles inconsistentes; R03: divergência de dados; R04: validação de formulário; R05: instabilidade dos testes. A priorização e os impactos potenciais estão na [matriz de riscos](docs/matriz-de-riscos.md).

## Automação e ferramentas
Cypress, JavaScript, Page Objects onde há ações reutilizáveis, Postman, Git e GitHub Actions. A collection contém cinco verificações HTTP, incluindo health check e respostas intencionais 200, 301, 404 e 500. Não representa uma suíte de API de negócio.

## Documentação
- [Plano de testes](docs/plano-de-testes.md)
- [Cenários BDD](docs/cenarios-de-testes.md)
- [Matriz de riscos](docs/matriz-de-riscos.md)
- [Sessões exploratórias](docs/testes-exploratorios.md)
- [Registro de bugs](docs/registro-de-bugs.md)
- [Collection Postman](postman/testes-api-expand.json)
- `cypress/e2e`: testes; `cypress/pages`: Page Objects; `.github/workflows`: pipeline.

## Como executar
Node.js 22 e npm. Na raiz, execute `npm install` e `npm test`. Para interface visual, `npm run teste:abrir`; para Chrome, `npm run teste:chrome`. Gere e versione o lockfile após instalação. A pipeline é manual na aba Actions. Importe a collection no Postman e desative o seguimento automático de redirects para verificar 301. Confirme as rotas antes de executar.

## Bugs encontrados
Nenhum confirmado. A página Flaky Test possui instabilidade intencional, que não deve ser registrada como defeito descoberto. O modelo de registro inclui severidade, prioridade, impacto e evidências.

## Resultados e limitações
14 cenários BDD, 12 implementações Cypress (85,7% dos BDD), 5 verificações Postman, 5 riscos mapeados. Nenhum teste executado. Não há taxa de aprovação nem evidências de execução. Seletores, regras de formulário, endpoints e pipeline ainda precisam ser confirmados. A cobertura informada não representa cobertura total do site.

## Autor
Breno Neves - Analista de Qualidade de Software (QA)
