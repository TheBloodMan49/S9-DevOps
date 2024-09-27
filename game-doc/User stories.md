# User stories

## #1

**En tant que** joueur, \
**je** veux visualiser mon score pendant la partie \
**afin** d'améliorer l'expérience utilisateur.

### Acceptance criteria

- [ ] Pendant une partie, le score sera affiché et mis à jour sur la droite de la grille.

## #2

**En tant que** joueur, \
**je** veux pouvoir choisir la palette d'images, \
**afin** d'avoir une expérience unique à chaque partie.

### Acceptance criteria

- [ ] Sur le menu principal avoir une liste des différents taquins ayant chacun une des palettes possibles
- [ ] Sélectionner un des taquins doit lancer une partie avec le taquin sélectionné
- [ ] Chaque taquin dans la liste doit disposer d'un nom pour l'identifier
- [ ] Une des palettes a les logos de Spring, NPM, Typescript, Gitlab, Java et Angular
- [ ] Une palette est constituée de 6 logos.

## #3

**En tant que** joueur, \
**je** veux avoir le choix de donner mon pseudo \
**afin** de pouvoir identifier le joueur.

### Acceptance criteria

- [ ] Une partie n'a qu'un seul joueur
- [ ] Avoir une fenêtre avant le début de partie où insérer le pseudo
- [ ] Une fois choisi le pseudo ne pourra pas être changé
- [ ] Pendant une partie, mon pseudo sera affiché au-dessus du score.

## #4

**En tant que** joueur, \
**je** veux pouvoir annuler mes actions \
**afin** d'améliorer l'expérience utilisateur.

### Acceptance criteria

- [ ] Avoir un bouton sur la gauche de l'écran de jeu permettant d'annuler la précédente action

## #5

**En tant que** joueur, \
**je** veux pouvoir refaire les actions que j'ai annulées \
**afin** d'améliorer l'expérience utilisateur.

### Acceptance criteria

- [ ] Avoir un bouton sur la gauche de l'écran de jeu permettant de refaire l'action précédemment annulée

## #6

**En tant que** joueur, \
**je** veux voir mes actions précédentes \
**afin** de pouvoir décider si je veux annuler ou refaire des actions.

### Acceptance criteria

- [ ] Avoir une vue sous forme d'arbre des précédentes boards
- [ ] (Nécessite "undo") Cliquer sur une board passée permet de revenir en arrière à cette board
- [ ] (Nécessite "redo") Cliquer sur une board future permet de retourner à cette board

## #7

**En tant que** joueur, \
**je** veux avoir un tableau des scores \
**afin** de pouvoir comparer mes performances avec celles des autres.

### Acceptance criteria

- [ ] Avoir un bouton en haut à droite affichant au milieu de l'écran le tableau des 5 meilleurs scores de la grille actuelle
- [ ] Le tableau a les colonnes de gauche à droite, **Rank**, **Name** et **Score**.
- [ ] Le but étant de finir la partie avec le plus petit score possible, un joueur j1 ayant un plus petit score qu'un joueur j2 sera placé au-dessus de j2 dans le tableau des scores.

## #8

**En tant que** joueur, \
**je** veux voir le motif à constituer \
**afin** de pouvoir réussir le jeu.

### Acceptance criteria

- [ ] Au milieu de l'écran afficher le motif à assembler avec le nombre de fois qu'il doit apparaître
- [ ] Le motif est un rectangle horizontal constitué de deux logos faisant parties de la palette.
- [ ] Pour réussir le motif actuel le joueur doit le faire apparaître le maximum de fois sur la grille
- [ ] Le nombre maximum d'apparitions du motif est affichée à la droite du motif
- [ ] Lorsque le motif est réussi le jeu doit passer au suivant

## #9

**En tant que** joueur, \
**je** veux voir le jeu de taquin \
**afin** de connaître le status de la partie.

### Acceptance criteria

- [ ] À droite de l'history, au-dessus du motif et à la gauche du score et du pseudo afficher le jeu de taquin (la grille)
- [ ] La grille est un carré composé de cases
- [ ] La grille est une vue en 2D
- [ ] La grille est obligatoirement en 4 x 4 cases
- [ ] Les cases doivent être vides ou contenir un logo
- [ ] Pendant une partie seule une case doit être vide

## #10

**En tant que** joueur, \
**je** veux intéragir avec le jeu de taquin \
**afin** de compléter la partie.

### Acceptance criteria

- [ ] Utilise le clic gauche de sa souris ou pavé tactile pour intéragir avec le taquin
- [ ] Lorsqu'une case est cliquée, elle se déplace vers la case vide
- [ ] S'il y a plusieurs case entre celle cliquée et la vide alors toutes celles entre sont aussi déplacées. Chaque case déplacée augmente bien d'un point le score.

## #11

**En tant que** joueur, \
**je** veux passer un bon moment \
**afin** de ne pas abîmer mes yeux.

### Acceptance criteria

- [ ] Ne pas utiliser la police BodoAmat
- [ ] Utiliser une police libre
- [ ] Utiliser une police agréable à lire

## #12

**En tant que** joueur, \
**je** veux pouvoir augmenter mon score \
**afin** de pouvoir par la suite me comparer aux autres.

### Acceptance criteria

- [ ] Un déplacement d'une case doit augmenter le score de 1 point
- [ ] Une action undo doit aussi augmenter le score de 1 point
- [ ] Une action redo doit également augmenter le score de 1 point

## #13

**En tant que** joueur, \
**je** veux pouvoir finir la partie \
**afin** de pouvoir faire autre chose.

### Acceptance criteria

- [ ] La partie se termine lorsque le dernier motif est complété

## #14

**En tant que** joueur, \
**je** veux ne pas m'identifier \
**afin** de ne pas perdre de temps.

### Acceptance criteria

- [ ] Ne pas avoir de système d'authentification
