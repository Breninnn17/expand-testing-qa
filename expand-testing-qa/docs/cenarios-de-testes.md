# Cenários BDD

Todos planejados, não executados. CT013 e CT014 são exploratórios.

## CT001 - Carregamento de elemento oculto
Risco: R01

- Dado Exemplo 1 aberto
- Quando acionar Start
- Então Hello World! fica visível.

## CT002 - Carregamento de elemento inserido
Risco: R01

- Dado Exemplo 2 aberto
- Quando acionar Start
- Então Hello World! fica visível.

## CT003 - Remover checkbox
Risco: R02

- Dado controle dinâmico aberto
- Quando acionar Remove
- Então checkbox deixa de existir.

## CT004 - Restaurar checkbox
Risco: R02

- Dado checkbox removido
- Quando acionar Add
- Então checkbox volta a existir.

## CT005 - Habilitar campo
Risco: R02

- Dado campo inicialmente desabilitado
- Quando acionar Enable
- Então campo aceita digitação.

## CT006 - Desabilitar campo
Risco: R02

- Dado campo habilitado
- Quando acionar Disable
- Então campo fica desabilitado.

## CT007 - Consistência da CPU
Risco: R03

- Dado tabela dinâmica aberta
- Quando localizar Chrome e coluna CPU pelo nome
- Então valor coincide com resumo.

## CT008 - Consistência após recarga
Risco: R03

- Dado tabela dinâmica aberta
- Quando recarregar e localizar novamente
- Então valor coincide com resumo atual.

## CT009 - Nome obrigatório
Risco: R04

- Dado formulário aberto
- Quando enviar sem nome
- Então campo de nome é inválido.

## CT010 - Telefone obrigatório
Risco: R04

- Dado formulário aberto
- Quando enviar sem telefone
- Então campo de telefone é inválido.

## CT011 - Data obrigatória
Risco: R04

- Dado formulário aberto
- Quando enviar sem data
- Então campo de data é inválido.

## CT012 - Pagamento obrigatório
Risco: R04

- Dado formulário aberto
- Quando enviar sem método de pagamento
- Então seleção é inválida.

## CT013 - Investigar instabilidade intencional
Risco: R05

- Dado página Flaky Test aberta
- Quando registrar estado inicial e recarregar até três vezes
- Então documentar mudanças e distinguir comportamento intencional de regressão.

## CT014 - Interrupção de carregamento
Risco: R01

- Dado carregamento iniciado
- Quando recarregar antes da conclusão
- Então investigar se a página volta ao estado inicial e permite nova tentativa.
