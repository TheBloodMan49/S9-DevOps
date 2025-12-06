describe('Board View - Complete Test Suite', () => {
  beforeEach(() => {
    // Navigation vers le menu et sélection d'un board
    cy.visit('http://localhost:4200');
    // selection du dernier board car adapté pour les tests
    cy.get('#boards-cont button', { timeout: 5000 }).last().click();
    cy.url().should('include', '/board');
  });

  describe('Board Rendering', () => {
    // La vue du board s'affiche correctement
    it('should display all main components in board view', () => {
      cy.get('#hero-board').should('be.visible');
      cy.get('app-grid').should('be.visible');
      cy.get('app-score-view').should('be.visible');
      cy.get('app-tree-history-view').should('be.visible');
    });

    // Container du board est bien formé
    it('should render board container with correct ID', () => {
      cy.get('#hero-board').should('have.id', 'hero-board');
    });
    
    // Composants enfants sont présents
    it('should contain grid component', () => {
      cy.get('app-grid').should('exist');
    });

    // Score view est présent
    it('should contain score view component', () => {
      cy.get('app-score-view').should('exist');
    });

    // Tree history view est présent
    it('should contain tree history component', () => {
      cy.get('app-tree-history-view').should('exist');
    });
  });

  describe('game', () => {
    // augmenter le score quand on clique
    it('increments score on click', () => {
      // j'ai remarqué que l'index des cells de la grille commence à 16
      cy.get('.cell-hero').eq(31).click();
      cy.get('#score').contains("1");
    })

    // déplacer une tuile -< l'image est déplacée
    it('moving image when a tile is clicked', () => {
      cy.get('.cell-hero').eq(16).find('img').should('have.attr', 'src', '/dev/angular.webp');
      cy.get('.cell-hero').eq(16).click();
      cy.get('.cell-hero').eq(16).find('img').should('have.attr', 'src', '');
      cy.get('#score').contains("1");
    });
  });

  describe('popup', () => {
    // popup quand on gagne
    it('should display popup on game win', () => {
      const winningClicks = [8,4,5,9,13];
      winningClicks.forEach(index => {
        cy.get('app-grid #main-grid-container .cell-hero').eq(index).click();
      });
      cy.get('h1[mat-dialog-title]').should('contain.text', 'Well done !');
      cy.get('mat-dialog-container').should('exist');
      cy.contains('You completed the puzzle in').should('be.visible');
    }); 
  });

  describe('leaderboard', () => {
    // on doit avoir les composant du leaderboard
    it('should display leaderboard components', () => {
      cy.get('app-score-view #title').contains('Leaderboard');
      cy.get('app-score-view #title').should('be.visible');
      cy.get('app-score-view #leaderboard').find('img').should('have.attr', 'src', '/ranking.svg');
      cy.get('app-score-view #leaderboard').should('be.visible');
      cy.get('app-score-view #playerName').contains('Player 1');
      cy.get('app-score-view #playerName').should('be.visible');
      cy.get('app-score-view #score').contains('Coups: 0');
      cy.get('app-score-view #score').should('be.visible');
    });

    // on doit pouvoir ouvrir le popup du leaderboard et avoir accès au classement
    it('should open leaderboard popup and display rankings', () => {
      cy.get('app-score-view #leaderboard').click();
      // Vu que dans les test precedants on a gagné au moins une fois, le leaderboard doit contenir au moins une entrée
      cy.get('table tr').its('length').should('be.gt', 1); 
      cy.contains('td', 'Player 1')
        .parent('tr')
        .within(() => {
          cy.contains('td', '5');
        });
    });
  });

  describe('History', () => {
    // undo
    it('undo button works and check score and the state of the grid', () => {

      cy.get('app-tree-history-view .button-undo-redo')
        .contains('undo')
        .should('be.visible');
      cy.get('app-tree-history-view .button-undo-redo')
        .contains('redo')
        .should('be.visible');

      cy.get('app-grid #main-grid-container .cell-hero').eq(0).find('img').should('have.attr', 'src','/dev/angular.webp');
      cy.get('app-grid #main-grid-container .cell-hero').eq(12).find('img').should('have.attr', 'src', '');
      cy.get('app-score-view #score').contains('Coups: 0');

      cy.get('app-grid #main-grid-container .cell-hero').eq(0).click();
      cy.get('app-score-view #score').contains('Coups: 1');
      cy.get('app-grid #main-grid-container .cell-hero').eq(0).find('img').should('have.attr', 'src','');
      cy.get('app-grid #main-grid-container .cell-hero').eq(12).find('img').should('have.attr', 'src', '/dev/java.webp');

      cy.get('app-tree-history-view .button-undo-redo')
        .contains('undo')
        .click();
      cy.get('app-score-view #score').contains('Coups: 2');
      cy.get('app-grid #main-grid-container .cell-hero').eq(0).find('img').should('have.attr', 'src','/dev/angular.webp');
      cy.get('app-grid #main-grid-container .cell-hero').eq(12).find('img').should('have.attr', 'src', '');
      
    })

    // redo
    it('redo button works and check score and the state of the grid', () => {
      cy.get('app-grid #main-grid-container .cell-hero').eq(0).click();

      cy.get('app-tree-history-view .button-undo-redo')
        .contains('undo')
        .click();

      cy.get('app-tree-history-view .button-undo-redo')
        .contains('redo')
        .click();
      cy.get('app-grid #main-grid-container .cell-hero').eq(0).find('img').should('have.attr', 'src','');
      cy.get('app-grid #main-grid-container .cell-hero').eq(12).find('img').should('have.attr', 'src', '/dev/java.webp');
      cy.get('app-score-view #score').contains('Coups: 3');
    });
      
  });

});  