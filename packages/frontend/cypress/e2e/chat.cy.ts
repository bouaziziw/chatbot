describe('Chat Application', () => {
  beforeEach(() => {
    cy.intercept('GET', '/api/messages/*', { body: { messages: [] } }).as('getMessages');
    cy.visit('/');
    cy.wait('@getMessages');
  });

  it('displays the chat header with bot name', () => {
    cy.contains('Support Bot').should('be.visible');
    cy.contains('Online').should('be.visible');
  });

  it('shows empty state placeholder when no messages', () => {
    cy.contains('Start a conversation').should('be.visible');
  });

  it('send button is disabled when input is empty', () => {
    cy.get('[data-testid="send-btn"]').should('be.disabled');
  });

  it('send button enables after typing', () => {
    cy.get('[data-testid="message-input"]').type('hello');
    cy.get('[data-testid="send-btn"]').should('not.be.disabled');
  });

  it('sends a message and displays user bubble', () => {
    cy.intercept('POST', '/api/messages', {
      statusCode: 201,
      body: {
        userMessage: {
          id: 'u1',
          content: 'hello',
          role: 'user',
          sessionId: 's1',
          createdAt: new Date().toISOString(),
        },
        botMessage: {
          id: 'b1',
          content: 'Hello! How can I assist you today?',
          role: 'bot',
          sessionId: 's1',
          createdAt: new Date().toISOString(),
        },
      },
    }).as('sendMsg');

    cy.sendChatMessage('hello');
    cy.wait('@sendMsg');

    cy.get('[data-testid="message-user"]').should('contain', 'hello');
    cy.get('[data-testid="message-bot"]').should('contain', 'Hello! How can I assist you today?');
  });

  it('shows loading spinner while waiting for response', () => {
    cy.intercept('POST', '/api/messages', (req) => {
      req.reply((res) => {
        res.setDelay(500);
        res.send({
          statusCode: 201,
          body: {
            userMessage: { id: 'u1', content: 'hi', role: 'user', sessionId: 's1', createdAt: new Date().toISOString() },
            botMessage: { id: 'b1', content: 'Hello!', role: 'bot', sessionId: 's1', createdAt: new Date().toISOString() },
          },
        });
      });
    }).as('sendDelayed');

    cy.sendChatMessage('hi');
    cy.get('[data-testid="typing-indicator"]').should('be.visible');
    cy.wait('@sendDelayed');
  });

  it('displays error banner on API failure', () => {
    cy.intercept('POST', '/api/messages', {
      statusCode: 500,
      body: { message: 'Internal server error.' },
    }).as('sendFail');

    cy.sendChatMessage('crash this');
    cy.wait('@sendFail');

    cy.get('[data-testid="error-banner"]').should('be.visible');
  });

  it('dismisses error banner', () => {
    cy.intercept('POST', '/api/messages', {
      statusCode: 500,
      body: { message: 'Error' },
    }).as('sendFail');

    cy.sendChatMessage('fail');
    cy.wait('@sendFail');

    cy.get('[aria-label="Dismiss error"]').click();
    cy.get('[data-testid="error-banner"]').should('not.exist');
  });

  it('clears conversation with the clear button', () => {
    cy.intercept('POST', '/api/messages', {
      statusCode: 201,
      body: {
        userMessage: { id: 'u1', content: 'hello', role: 'user', sessionId: 's1', createdAt: new Date().toISOString() },
        botMessage: { id: 'b1', content: 'Hello!', role: 'bot', sessionId: 's1', createdAt: new Date().toISOString() },
      },
    }).as('sendMsg');

    cy.sendChatMessage('hello');
    cy.wait('@sendMsg');
    cy.get('[data-testid="message-user"]').should('exist');

    cy.get('[data-testid="clear-btn"]').click();
    cy.get('[data-testid="message-user"]').should('not.exist');
    cy.contains('Start a conversation').should('be.visible');
  });

  it('input is cleared after sending a message', () => {
    cy.intercept('POST', '/api/messages', {
      statusCode: 201,
      body: {
        userMessage: { id: 'u1', content: 'test', role: 'user', sessionId: 's1', createdAt: new Date().toISOString() },
        botMessage: { id: 'b1', content: 'Reply', role: 'bot', sessionId: 's1', createdAt: new Date().toISOString() },
      },
    });

    cy.sendChatMessage('test');
    cy.get('[data-testid="message-input"]').should('have.value', '');
  });
});
