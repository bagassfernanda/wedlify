afterEach(function () {
  if (this.currentTest?.state !== 'passed') {
    return;
  }

  const testName = this.currentTest.title.replace(/[^a-z0-9-_]+/gi, '-');
  cy.screenshot(`${Cypress.spec.name}/${testName}`);
});
