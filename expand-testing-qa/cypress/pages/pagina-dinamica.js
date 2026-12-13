class PaginaDinamica {
  acessar(rota) { cy.visit(rota); }
  acionar(texto) { cy.contains('button', new RegExp('^' + texto + '$')).click(); }
  validarResultado() { cy.contains('Hello World!').should('be.visible'); }
  checkbox() { return cy.get('input[type="checkbox"]'); }
  campo() { return cy.get('input[type="text"]'); }
}
export default new PaginaDinamica();
