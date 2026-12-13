import pagina from '../pages/pagina-dinamica';
describe('Controles dinâmicos - R02', () => {
  beforeEach(() => pagina.acessar('/dynamic-controls'));
  it('CT003 - Remove checkbox', () => {
    pagina.checkbox().should('exist'); pagina.acionar('Remove'); pagina.checkbox().should('not.exist');
  });
  it('CT004 - Restaura checkbox', () => {
    pagina.acionar('Remove'); pagina.checkbox().should('not.exist'); pagina.acionar('Add'); pagina.checkbox().should('be.visible');
  });
  it('CT005 - Habilita campo', () => {
    pagina.campo().should('be.disabled'); pagina.acionar('Enable'); pagina.campo().should('be.enabled').type('QA').should('have.value', 'QA');
  });
  it('CT006 - Desabilita campo', () => {
    pagina.acionar('Enable'); pagina.campo().should('be.enabled'); pagina.acionar('Disable'); pagina.campo().should('be.disabled');
  });
});
