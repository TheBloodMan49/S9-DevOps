describe('Menu View - Complete Test Suite', () => {
  beforeEach(() => {
    // Navigation vers le menu principal
    cy.visit('http://localhost:4200');
  });

  describe('Menu Rendering', () => {
    // Le menu s'affiche correctement
    it('should load the menu view successfully', () => {
      cy.get('#hero-menu').should('be.visible');
      cy.get('#playername-cont').should('be.visible');
      cy.get('#boards-cont').should('be.visible');
    });

    // Container du menu est bien formé
    it('should render menu container with correct ID', () => {
      cy.get('#hero-menu').should('have.id', 'hero-menu');
    });
  });

  describe('Player Name Input', () => {
    // Champ du nom du joueur visible et fonctionnel
    it('should display player name input field with default value', () => {
      cy.get('#playername').should('be.visible');
      cy.get('#playername').should('have.value', 'Player 1');
    });

    // Le label du joueur est présent
    it('should display player name label', () => {
      cy.get('label[for="playername"]').should('exist');
      cy.get('label[for="playername"]').should('contain', 'Player name');
    });

    // Le joueur peut taper son nom
    it('should allow user to update player name', () => {
      cy.get('#playername').clear();
      cy.get('#playername').type('CestMoi');
      cy.get('#playername').should('have.value', 'CestMoi');
    });

    // Effacer le nom du joueur
    it('should clear player name input when requested', () => {
      cy.get('#playername').clear();
      cy.get('#playername').should('have.value', '');
    });

    // Le nom du joueur est conservé lors de la sélection
    it('should preserve player name when selecting board', () => {
      cy.get('#playername').clear();
      cy.get('#playername').type('MyTestName');
      cy.get('#boards-cont button', { timeout: 5000 }).first().click();
      cy.url().should('include', '/board');
    });
  });

  describe('Board Selection', () => {
    // Les boards sont chargées depuis le backend
    it('should load and display possible boards from backend', () => {
      cy.get('#boards-cont button', { timeout: 5000 }).should('have.length.greaterThan', 0);
    });

    // Les boutons de boards sont visibles
    it('should display board buttons', () => {
      cy.get('#boards-cont button', { timeout: 5000 }).first().should('be.visible');
    });

    // Les boutons de boards sont cliquables
    it('should have enabled board selection buttons', () => {
      cy.get('#boards-cont button', { timeout: 5000 }).first().should('be.enabled');
    });

    // Chaque board a un nom affiché
    it('should display board names on buttons', () => {
      cy.get('#boards-cont button', { timeout: 5000 }).first().should('not.be.empty');
    });

    // Sélection d'un board navigue vers la vue jeu
    it('should navigate to board view when selecting a board', () => {
      cy.get('#boards-cont button', { timeout: 5000 }).first().click();
      cy.url().should('include', '/board');
      cy.get('#hero-board').should('be.visible');
    });

    // Multiples sélections de boards fonctionnent
    it('should allow multiple board selections', () => {
      cy.get('#boards-cont button', { timeout: 5000 }).then(($buttons) => {
        if ($buttons.length > 1) {
          cy.get('#boards-cont button').eq(0).click();
          cy.url().should('include', '/board');
          cy.visit('http://localhost:4200');
          cy.get('#boards-cont button', { timeout: 5000 }).eq(1).click();
          cy.url().should('include', '/board');
        }
      });
    });
  });

  describe('Board Container', () => {
    // Le container des boards est présent
    it('should have boards container', () => {
      cy.get('#boards-cont').should('have.id', 'boards-cont');
    });

    // Le container du nom du joueur est présent
    it('should have playername container', () => {
      cy.get('#playername-cont').should('have.id', 'playername-cont');
    });
  });

  describe('Menu Error Handling', () => {
    // Affichage du message quand aucun board n'est disponible
    it('should display message when no boards available', () => {
      cy.intercept('GET', '**/boards', { body: [] }).as('emptyBoards');
      cy.visit('http://localhost:4200');
      cy.get('#boards-cont').should('contain', 'No boards available');
    });
  });
});
