import pagina from '../pages/pagina-formulario';
describe('Validação de formulário - R04', () => {
  beforeEach(() => pagina.acessar());
  // Seletores propostos; confirmar no DOM antes da execução.
  const campos = [ ['CT009', '#validationCustom01', 'nome'], ['CT010', '#validationCustom02', 'telefone'], ['CT011', 'input[type="date"]', 'data'], ['CT012', 'select', 'pagamento'] ];
  campos.forEach(([id, seletor, nome]) => {
    it(`${id} - Valida ${nome} obrigatório`, () => { pagina.enviar(); pagina.validarObrigatorio(seletor); });
  });
});
