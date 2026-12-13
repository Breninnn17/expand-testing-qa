# Plano de testes
## Objetivo
Validar estados assíncronos, consistência de dados e prevenção de regressões em exemplos independentes do Expand Testing.
## Estratégia
Automatizar resultados determinísticos com espera por condição, sem sleeps fixos e sem retries de teste. Investigar instabilidade separadamente. Comparar valores dinâmicos pela semântica, não pela posição fixa. Validar campos obrigatórios por estado de validade HTML; confirmar regras no navegador antes de concluir defeito.
## Escopo
Dynamic Loading, Dynamic Controls, Dynamic Table, Form Validation, Flaky Test e códigos HTTP. Fora do escopo: carga, segurança ofensiva e demais exemplos.
## Critérios
Entrada: ambiente acessível e dependências instaladas. Saída proposta: executar casos prioritários, registrar evidências, investigar falhas e reavaliar riscos. Nenhum resultado ainda.
## Decisão de automação
CT001–CT012 são candidatos à regressão; CT013–CT014 ficam exploratórios por dependerem de observação temporal. Falha de infraestrutura não é automaticamente bug.
