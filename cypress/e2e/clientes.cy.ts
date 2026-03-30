describe('Clientes - POC', () => {
  it('lista, filtra y crea un cliente', () => {
    cy.visit('/clientes');

    // tabla con datos
    cy.get('[data-cy="clientes-tabla"]').should('exist');
    cy.contains('.p-datatable-tbody', 'Cliente 01', { timeout: 10000 }).should('exist');

    // filtrado global
    cy.get('[data-cy="clientes-buscar"]').clear().type('Cliente 01');
    cy.contains('.p-datatable-tbody', 'Cliente 01', { timeout: 10000 }).should('exist');
    cy.contains('.p-datatable-tbody', 'Cliente 02').should('not.exist');

    // crear nuevo
    cy.get('[data-cy="clientes-nuevo"]').click();

    const nombre = 'Cliente Cypress';

    cy.get('[data-cy="cliente-nombre"]').find('input').clear().type(nombre);
    cy.get('[data-cy="cliente-nif"]').find('input').clear().type('12345678Z');
    cy.get('[data-cy="cliente-email"]').find('input').clear().type('cypress@unifema.demo');
    cy.get('[data-cy="cliente-direccion"]').find('input').clear().type('Calle Cypress 1');

    cy.get('[data-cy="cliente-guardar"]').click();

    // vuelve al listado y se puede localizar el nuevo cliente
    cy.url().should('include', '/clientes');
    cy.get('[data-cy="clientes-buscar"]').clear().type(nombre);
    cy.contains('.p-datatable-tbody', nombre, { timeout: 10000 }).should('exist');
    cy.contains('.p-datatable-tbody', 'Sin clientes').should('not.exist');
  });
});
