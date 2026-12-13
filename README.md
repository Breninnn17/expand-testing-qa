
# Expand Testing - Quality Assurance | Regression Testing

Projeto de garantia de qualidade de uma aplicação Web, abrangendo estratégia de testes, análise de riscos, planejamento de testes exploratórios, verificações HTTP e automação de interfaces dinâmicas.

O principal problema abordado é a confiabilidade dos testes em aplicações que possuem carregamentos assíncronos, mudanças de estado e dados variáveis.

A estratégia busca prevenir regressões e reduzir a fragilidade da automação, considerando não apenas o comportamento da aplicação, mas também a qualidade e a confiabilidade dos próprios testes automatizados.

## Objetivo do projeto

Avaliar o comportamento de interfaces dinâmicas, identificar possíveis inconsistências e desenvolver uma estratégia de testes que permita validar funcionalidades sem depender de condições frágeis de execução.

O projeto busca demonstrar competências em:

- Planejamento e estratégia de testes;
- Análise e identificação de riscos;
- Pensamento crítico e investigativo;
- Planejamento de testes exploratórios;
- Validação de comportamentos assíncronos;
- Validação de mudanças de estado;
- Consistência de dados dinâmicos;
- Testes positivos e negativos;
- Investigação de testes instáveis (Flaky Tests);
- Confiabilidade da automação;
- Validação de respostas HTTP;
- Prevenção de regressões;
- Documentação de defeitos.

## Sistema testado

**Expand Testing - Practice Test Automation**

https://practice.expandtesting.com/

Plataforma de demonstração que disponibiliza diferentes funcionalidades para práticas de testes de software, incluindo componentes dinâmicos, formulários, tabelas, carregamentos assíncronos e respostas HTTP.

A plataforma reúne exemplos independentes de funcionalidades Web e HTTP, não representando um produto comercial integrado.

O escopo foi definido considerando situações técnicas encontradas em aplicações reais, principalmente aquelas que podem comprometer a confiabilidade dos testes automatizados.

## Escopo dos testes

| Funcionalidade | Objetivo da validação |
|---|---|
| Dynamic Loading | Validar a apresentação de resultados após carregamentos assíncronos |
| Dynamic Controls | Validar mudanças de estado dos componentes |
| Dynamic Table | Validar a consistência de informações dinâmicas |
| Form Validation | Validar campos obrigatórios e entradas inválidas |
| Flaky Tests | Investigar comportamentos instáveis e intermitentes |
| HTTP Status Codes | Validar o comportamento de diferentes respostas HTTP |
| Health Check | Verificar a disponibilidade do serviço |

Não faz parte do objetivo automatizar todas as funcionalidades disponíveis na plataforma.

A seleção foi direcionada para cenários que permitem demonstrar diferentes técnicas de testes, investigação e decisões relacionadas à confiabilidade da automação.

## Estratégia de testes

A estratégia foi elaborada considerando o comportamento dinâmico da aplicação, a consistência das informações e os desafios relacionados à sincronização dos testes automatizados.

As abordagens contempladas incluem:

- Testes funcionais;
- Testes End-to-End (E2E);
- Testes positivos e negativos;
- Planejamento de testes exploratórios;
- Testes de regressão;
- Validação de campos obrigatórios;
- Validação de mudanças de estado;
- Validação de consistência de dados;
- Validação de comportamentos assíncronos;
- Verificação de respostas HTTP;
- Investigação de instabilidade.

Os cenários foram documentados utilizando BDD (Behavior Driven Development), seguindo a estrutura Dado, Quando e Então.

### Critérios para seleção dos cenários

A seleção considera:

- Complexidade do comportamento da aplicação;
- Dependência de carregamentos assíncronos;
- Possibilidade de inconsistência dos dados;
- Potencial de regressão;
- Confiabilidade dos resultados;
- Viabilidade da automação;
- Necessidade de investigação manual.

Nem todos os comportamentos precisam ser automatizados imediatamente.

Cenários que dependem de investigação temporal, observação e reprodução de comportamentos intermitentes foram mantidos como propostas de testes exploratórios.

## Riscos identificados

Durante o planejamento, foram considerados riscos relacionados tanto ao comportamento da aplicação quanto à confiabilidade da automação.

| ID | Risco | Impacto potencial | Pontuação | Classificação |
|---|---|---|---:|---|
| R01 | Resultado assíncrono não apresentado | Usuário não consegue concluir ou visualizar uma operação | 9 | Alto |
| R02 | Estado de controles inconsistente | Interface permite ou impede ações incorretamente | 6 | Alto |
| R03 | Divergência de dados | Informações incorretas são apresentadas ao usuário | 6 | Alto |
| R04 | Validação inadequada de formulários | Aceitação de informações inválidas | 4 | Médio |
| R05 | Instabilidade dos testes automatizados | Resultados pouco confiáveis e dificuldade de identificar regressões | 6 | Alto |

As classificações representam estimativas realizadas durante o planejamento, não resultados comprovados durante a execução.

A matriz considera a probabilidade e o impacto potencial de cada risco para orientar a seleção e a priorização dos testes.

[Matriz de riscos](docs/matriz-de-riscos.md)

## Cobertura dos cenários

Foram elaborados 14 cenários funcionais em BDD, dos quais 12 possuem implementação automatizada utilizando Cypress.

| Funcionalidade | BDD | Cypress |
|---|---:|---:|
| Carregamento dinâmico | 2 | 2 |
| Controles dinâmicos | 4 | 4 |
| Tabela dinâmica | 2 | 2 |
| Validação de formulários | 4 | 4 |
| Investigação exploratória | 2 | 0 |
| **Total** | **14** | **12** |

Além dos cenários funcionais, foram elaboradas cinco verificações HTTP utilizando Postman.

### Carregamento dinâmico

Validar a apresentação dos resultados após operações assíncronas, considerando que determinados elementos podem não estar imediatamente disponíveis na interface.

### Controles dinâmicos

Validar mudanças de estado dos componentes, considerando situações em que elementos são adicionados, removidos, habilitados ou desabilitados.

### Tabelas dinâmicas

Validar a consistência das informações apresentadas, evitando depender exclusivamente de posições fixas de linhas e colunas.

### Validação de formulários

Validar campos obrigatórios e o comportamento da aplicação diante de entradas inválidas, sem presumir regras de negócio que não estejam documentadas.

### Investigação exploratória

Investigar comportamentos intermitentes, condições temporais e situações que exigem observação antes da definição de uma estratégia de automação.

[Cenários de testes BDD](docs/cenarios-de-testes.md)

## Confiabilidade da automação

Um dos principais diferenciais deste projeto é a preocupação com a estabilidade e a manutenção dos testes automatizados.

Aplicações dinâmicas podem apresentar diferentes tempos de resposta, alterações na estrutura dos elementos e mudanças de estado durante uma operação.

Uma automação que depende de tempos fixos ou posições específicas pode apresentar falhas mesmo quando a aplicação está funcionando corretamente.

### Esperas fixas versus esperas por condição

Uma abordagem baseada em tempo fixo pode tornar os testes frágeis:

```javascript
cy.contains('button', 'Start').click();

cy.wait(5000);

cy.contains('Hello World!').should('be.visible');
```

Nesse exemplo, o teste aguarda cinco segundos independentemente do comportamento da aplicação.

Caso o carregamento demore mais que o esperado, o teste poderá falhar. Caso termine antes, haverá uma espera desnecessária.

Uma abordagem baseada em condição utiliza os mecanismos de repetição das consultas e validações do Cypress:

```javascript
cy.contains('button', 'Start').click();

cy.contains('Hello World!')
  .should('be.visible');
```

Dessa forma, o teste aguarda a condição esperada dentro do timeout configurado.

Os exemplos ilustram a estratégia de sincronização adotada no projeto.

### Decisões técnicas

| Decisão | Justificativa |
|---|---|
| Evitar esperas fixas | Reduzir dependência de tempos arbitrários |
| Aguardar condições observáveis | Validar o comportamento esperado da aplicação |
| Localizar colunas pelo nome | Evitar dependência de posições fixas |
| Evitar retries indiscriminados | Não mascarar comportamentos instáveis |
| Utilizar Page Objects quando necessário | Facilitar reutilização e manutenção |
| Manter cenários exploratórios | Permitir investigação antes da automação |

O objetivo é construir testes que sejam úteis para identificar regressões, evitando que a própria implementação se torne uma fonte de resultados inconsistentes.

## Testes exploratórios

Foram planejadas duas sessões exploratórias voltadas à investigação de comportamentos que exigem observação e análise.

A proposta considera que nem todas as falhas podem ser identificadas exclusivamente por cenários previamente definidos.

As sessões contemplam:

- Definição do objetivo da investigação;
- Delimitação do escopo;
- Tempo estimado;
- Identificação de comportamentos inesperados;
- Investigação de condições temporais;
- Tentativas de reprodução;
- Registro de observações;
- Coleta de evidências;
- Identificação de novos cenários de testes.

A execução exploratória poderá contribuir para identificar comportamentos que não foram considerados durante o planejamento inicial.

Os resultados poderão orientar a criação de novos cenários ou a revisão dos testes existentes.

As sessões ainda não foram executadas.

[Sessões exploratórias](docs/testes-exploratorios.md)

## Investigação de Flaky Tests

Flaky Tests são testes que podem apresentar resultados diferentes entre execuções, mesmo sem alterações relevantes no código ou nas condições esperadas.

Entre as possíveis causas estão:

- Problemas de sincronização;
- Dependência de tempos fixos;
- Dados de teste inconsistentes;
- Dependência entre cenários;
- Instabilidade do ambiente;
- Alterações inesperadas de estado;
- Comportamentos assíncronos.

A estratégia de investigação proposta considera:

1. Identificar o comportamento inconsistente.
2. Registrar as condições de execução.
3. Investigar a possibilidade de reprodução.
4. Analisar se a origem está na aplicação, no ambiente ou na automação.
5. Coletar evidências.
6. Definir possíveis ações corretivas.
7. Avaliar a necessidade de novos testes de regressão.

A página Flaky Test da plataforma possui instabilidade intencional para fins de demonstração.

Esse comportamento conhecido não deve ser registrado como um defeito descoberto durante o projeto.

## Verificações HTTP

Foram elaboradas cinco verificações utilizando Postman, com foco na interpretação de respostas HTTP e na disponibilidade do serviço.

| Cenário | Objetivo |
|---|---|
| Health Check | Verificar a disponibilidade do serviço |
| HTTP 200 | Validar uma resposta de sucesso |
| HTTP 301 | Validar uma resposta de redirecionamento permanente |
| HTTP 404 | Validar uma resposta de recurso não encontrado |
| HTTP 500 | Validar uma resposta de erro interno do servidor |

As verificações buscam demonstrar a capacidade de interpretar diferentes comportamentos HTTP e compreender seus significados durante uma investigação.

Os códigos são respostas intencionais disponibilizadas pela plataforma.

Uma resposta HTTP 500 em uma rota criada especificamente para retornar esse código não representa, por si só, um defeito encontrado.

A collection não representa uma suíte de testes de API de negócio, pois seu objetivo é validar comportamentos HTTP específicos.

As rotas e respostas esperadas ainda precisam ser confirmadas durante a execução.

[Collection Postman](postman/testes-api-expand.json)

## Automação de testes

A automação Web foi desenvolvida utilizando Cypress e JavaScript, com foco na organização, reutilização, manutenção e confiabilidade dos testes.

A estrutura contempla:

- Page Object Model (POM);
- Organização dos testes por funcionalidade;
- Reutilização de ações;
- Validação de resultados observáveis;
- Validação de mudanças de estado;
- Sincronização baseada em condições;
- Validação de dados dinâmicos;
- Rastreabilidade entre cenários BDD e automação;
- Pipeline de integração contínua com GitHub Actions.

O Page Object Model foi aplicado onde existem ações reutilizáveis, evitando abstrações que não agreguem valor à manutenção do projeto.

A automação busca validar o comportamento da aplicação, não apenas a existência ou interação com elementos da interface.

## Prevenção de regressões

Os cenários automatizados foram selecionados considerando comportamentos que devem permanecer consistentes após alterações na aplicação.

Entre os principais pontos estão:

- Apresentação de resultados após carregamentos;
- Mudanças de estado dos componentes;
- Disponibilidade de elementos interativos;
- Consistência das informações apresentadas;
- Validação de campos obrigatórios;
- Tratamento de entradas inválidas.

A repetição dessas verificações pode contribuir para identificar regressões introduzidas durante alterações no sistema.

A confiabilidade e a efetividade da suíte ainda precisam ser comprovadas durante a execução.

## Tecnologias e ferramentas

| Ferramenta | Finalidade |
|---|---|
| Cypress | Automação de testes Web |
| JavaScript | Desenvolvimento dos testes automatizados |
| Postman | Verificações e diagnóstico HTTP |
| BDD | Documentação dos cenários |
| Page Object Model | Organização e reutilização de código |
| Testes exploratórios | Investigação de comportamentos inesperados |
| Node.js | Ambiente de execução |
| Git | Controle de versionamento |
| GitHub | Versionamento e documentação |
| GitHub Actions | Integração contínua |

## Bugs encontrados

Até o momento, não existem defeitos confirmados, pois os testes ainda não foram executados na aplicação.

Foi elaborado um modelo de registro de defeitos contemplando:

- Identificador do defeito;
- Título e descrição;
- Cenário relacionado;
- Risco associado;
- Ambiente de execução;
- Passos para reprodução;
- Resultado esperado;
- Resultado obtido;
- Severidade;
- Prioridade;
- Impacto no usuário;
- Evidências.

Durante uma investigação, é importante diferenciar:

- Defeitos reais da aplicação;
- Falhas na implementação dos testes;
- Instabilidade do ambiente;
- Comportamentos intencionais da plataforma.

Uma falha de execução não significa necessariamente que existe um defeito na aplicação.

A classificação deverá considerar a reprodução, as evidências e o impacto observado.

[Registro de bugs](docs/registro-de-bugs.md)

## Estrutura do projeto

- [Plano de testes](docs/plano-de-testes.md)
- [Cenários de testes BDD](docs/cenarios-de-testes.md)
- [Matriz de riscos](docs/matriz-de-riscos.md)
- [Sessões exploratórias](docs/testes-exploratorios.md)
- [Registro de bugs](docs/registro-de-bugs.md)
- [Collection Postman](postman/testes-api-expand.json)
- `cypress/e2e`: testes automatizados;
- `cypress/pages`: Page Objects;
- `cypress/support`: configurações de suporte;
- `.github/workflows`: pipeline de testes.

## Como executar o projeto

### Pré-requisitos

- Node.js 22;
- npm;
- Git;
- Postman.

### Clonar o repositório

```bash
git clone https://github.com/Breninnn17/expand-testing-qa.git
```

### Acessar o projeto

```bash
cd expand-testing-qa
```

### Instalar as dependências

```bash
npm install
```

Após a instalação, recomenda-se versionar o arquivo `package-lock.json` para permitir instalações reproduzíveis utilizando `npm ci`.

### Executar os testes automatizados

Executar todos os testes:

```bash
npm test
```

Abrir a interface do Cypress:

```bash
npm run teste:abrir
```

Executar utilizando o navegador Chrome:

```bash
npm run teste:chrome
```

### Executar as verificações HTTP

Importe a collection disponível na pasta `postman`.

Antes da execução:

- Confira as rotas utilizadas;
- Desative o seguimento automático de redirecionamentos para validar a resposta HTTP 301;
- Execute as requisições;
- Analise os códigos de resposta e as validações.

### Executar pelo GitHub Actions

Acesse a aba Actions do repositório e acione manualmente o workflow de testes automatizados.

A execução manual evita disparos desnecessários contra o ambiente público de demonstração.

### Executar as sessões exploratórias

Utilize o documento de sessões exploratórias como referência para conduzir as investigações.

Registre as condições observadas, comportamentos inesperados, evidências e possíveis oportunidades de melhoria na cobertura dos testes.

## Resultados e indicadores

| Indicador | Resultado |
|---|---:|
| Cenários funcionais documentados | 14 |
| Cenários automatizados com Cypress | 12 |
| Verificações HTTP elaboradas | 5 |
| Sessões exploratórias planejadas | 2 |
| Riscos mapeados | 5 |
| Riscos classificados como altos | 4 |
| Riscos classificados como médios | 1 |
| Total de verificações Web e HTTP implementadas | 17 |
| Cobertura de automação dos cenários BDD | 85,7% |
| Testes executados | 0 |
| Defeitos confirmados | 0 |

A cobertura de automação representa a proporção dos cenários BDD que possuem implementação automatizada, não a cobertura total da aplicação.

Os dois cenários exploratórios foram mantidos fora da automação por decisão de estratégia de testes.

Ainda não existem indicadores de aprovação, reprovação ou estabilidade dos testes automatizados.

## Limitações do projeto

- Os testes ainda não foram executados.
- Os seletores precisam ser validados em execução.
- As regras esperadas dos formulários precisam ser confirmadas.
- As rotas e respostas HTTP precisam ser verificadas.
- As sessões exploratórias ainda não foram executadas.
- A estabilidade da automação ainda não foi comprovada.
- Alterações no ambiente público podem afetar os resultados.
- A pipeline ainda precisa ser validada em execução.
- Não existem evidências ou defeitos confirmados.
- As verificações HTTP não representam uma suíte de API de negócio.

## Status do projeto

- [x] Planejamento e estratégia de testes
- [x] Definição do escopo
- [x] Identificação e classificação dos riscos
- [x] Elaboração da matriz de riscos
- [x] Documentação de 14 cenários BDD
- [x] Implementação de 12 cenários Cypress
- [x] Elaboração de 5 verificações HTTP
- [x] Planejamento de 2 sessões exploratórias
- [x] Definição da estratégia de sincronização
- [x] Modelo de registro de defeitos
- [x] Configuração do GitHub Actions

      
## Conclusão

O projeto demonstra uma abordagem de qualidade de software que considera tanto o comportamento da aplicação quanto a confiabilidade dos mecanismos utilizados para testá-la.

O principal diferencial está na seleção de cenários dinâmicos, no planejamento de investigações exploratórias, na análise de riscos e na tomada de decisões para reduzir a fragilidade da automação.

A estratégia busca contribuir para a prevenção de regressões, a manutenção dos testes e a identificação de possíveis inconsistências, evitando que resultados instáveis comprometam a confiança no processo de qualidade.

## Autor

**Breno Neves**

Analista de Qualidade de Software (QA)

GitHub: https://github.com/Breninnn17

