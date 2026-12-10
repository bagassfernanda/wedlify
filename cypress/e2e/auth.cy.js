describe('Autentikasi', () => {
  it('menampilkan halaman masuk dan kolom yang diperlukan', () => {
    cy.visit('/#/login');

    cy.contains('h1', 'Masuk').should('be.visible');
    cy.get('input[name="email"]').should('be.visible');
    cy.get('input[name="password"]').should('be.visible');
    cy.get('[data-testid="login-submit"]').should('be.enabled');
  });

  it('menampilkan validasi saat email dan password kosong', () => {
    cy.visit('/#/login');
    cy.get('[data-testid="login-submit"]').click();

    cy.get('[data-testid="error-email"]').should('contain.text', 'Email wajib diisi');
    cy.get('[data-testid="error-password"]').should('contain.text', 'Password wajib diisi');
  });

  it('mengarahkan pengunjung yang belum masuk ke halaman login', () => {
    cy.visit('/#/orders');

    cy.location('hash').should('include', '#/login?info=required');
    cy.contains('h1', 'Masuk').should('be.visible');
  });
});
