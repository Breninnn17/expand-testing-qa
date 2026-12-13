describe('Consistência de dados - R03', () => {
  function validarCPU() {
    cy.get('table').should(($tabela) => {
      const colunas = $tabela.find('thead th').toArray().map(el => el.textContent.trim());
      const cpu = colunas.indexOf('CPU');
      const nome = colunas.indexOf('Name');
      expect(cpu).to.be.at.least(0); expect(nome).to.be.at.least(0);
      const linha = $tabela.find('tbody tr').toArray().find(el => el.cells[nome]?.textContent.trim() === 'Chrome');
      expect(linha, 'Linha Chrome').to.exist;
      expect(linha.cells[cpu].textContent.trim()).to.match(/^\d+(\.\d+)?%$/);
    }).then(($tabela) => {
      const colunas = $tabela.find('thead th').toArray().map(el => el.textContent.trim());
      const linha = $tabela.find('tbody tr').toArray().find(el => el.cells[colunas.indexOf('Name')].textContent.trim() === 'Chrome');
      const valor = linha.cells[colunas.indexOf('CPU')].textContent.trim();
      cy.contains(/^Chrome CPU:/).should('have.text', `Chrome CPU: ${valor}`);
    });
  }
  beforeEach(() => cy.visit('/dynamic-table'));
  it('CT007 - Compara CPU com resumo', validarCPU);
  it('CT008 - Compara novamente após recarga', () => { validarCPU(); cy.reload(); validarCPU(); });
});
