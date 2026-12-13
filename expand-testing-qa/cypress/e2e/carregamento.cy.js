import pagina from '../pages/pagina-dinamica';
describe('Carregamento assíncrono', () => {
  [1, 2].forEach((exemplo) => {
    it(`CT00${exemplo} - R01 - Exibe resultado após ação`, () => {
      pagina.acessar(`/dynamic-loading/${exemplo}`);
      cy.get('body').should(($body) => {
        expect($body.find(':visible').filter((_, el) => el.textContent.trim() === 'Hello World!').length).to.equal(0);
      });
      pagina.acionar('Start');
      pagina.validarResultado();
    });
  });
});
