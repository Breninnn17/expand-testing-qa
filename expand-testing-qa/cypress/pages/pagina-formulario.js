class PaginaFormulario {
  acessar() { cy.visit('/form-validation'); }
  enviar() { cy.contains('button', /^Register$/).click(); }
  validarObrigatorio(seletor) {
    cy.get(seletor).should(($campo) => {
      expect($campo[0].validity.valueMissing).to.equal(true);
    });
  }
}
export default new PaginaFormulario();
