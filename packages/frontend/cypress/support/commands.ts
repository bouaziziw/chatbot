declare global {
  namespace Cypress {
    interface Chainable {
      sendChatMessage(text: string): Chainable<void>;
    }
  }
}

Cypress.Commands.add('sendChatMessage', (text: string) => {
  cy.get('[data-testid="message-input"]').type(text);
  cy.get('[data-testid="send-btn"]').click();
});

export {};
