# DriveNow – Location de voitures

Application web 100 % HTML / CSS / JavaScript (aucun framework, aucun serveur requis).

## Lancer
Ouvrez `index.html` dans un navigateur (ou servez le dossier : `python3 -m http.server`).

## Structure
- `index.html` : page unique (navigation par #accueil, #voitures, #reservation, #compte, #admin…)
- `css/style.css` : design (thème sombre, accents rouges, responsive)
- `js/app.js` : logique (catalogue, prix dynamique, réservation, contrat signé, comptes, admin)
- `assets/cars/` : photos des voitures · `assets/video/` : vidéo d'accueil (mp4 + webm + affiche)

## Comptes de démonstration
- Client : client@drivenow.dz / client123
- Admin : admin@drivenow.dz / admin123

## Tarification
Prix à l'heure, plafonné au prix journalier. **Réduction automatique de 20 % pour toute location de 10 jours (240 h) et plus.**
Assurance 500 DA/jour + frais de service 3 %.

## Remarques
- Les données (voitures, réservations, comptes) sont stockées dans le navigateur (`localStorage`) : c'est une démo front-end. Pour la production, ajoutez un vrai backend et une base de données.
- Pour remplacer la vidéo : gardez le même nom de fichier dans `assets/video/` (format portrait recommandé, sans son).
- Contrat PDF : bouton Contrat puis Imprimer / Enregistrer en PDF du navigateur.
