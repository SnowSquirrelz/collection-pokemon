# Ma collection Pokémon

Appli web personnelle de suivi de collection (cartes en français, scellé, doublons, souhaits, stats).

- **Hébergement** : GitHub Pages (ce dépôt).
- **Sauvegarde** : Firebase (connexion par e-mail, Firestore), synchronisée entre appareils et utilisable hors ligne. Sans configuration dans `config.js`, l'appli marche en mode local.
- **Prix des cartes** : moyenne Cardmarket sur 7 jours via l'API gratuite [TCGdex](https://tcgdex.dev), relevée automatiquement une fois par jour à l'ouverture.
- **Prix du scellé** : `prices.json`, mis à jour chaque semaine par une tâche programmée de Claude.
- **Scanner** : caméra en direct, détection et redressement de la carte (`vision.js`), lecture du numéro et du nom avec Tesseract.js.

## Fichiers

| Fichier | Rôle |
| --- | --- |
| `index.html` | Page et styles |
| `app.js` | L'appli |
| `vision.js` | Détection de la carte sur l'image |
| `store.js` | Sauvegarde (Firebase ou locale), photos, téléchargements |
| `config.js` | Configuration Firebase (valeurs publiques) |
| `prices.json` | Cotes du scellé ; `watch` = produits à coter |
| `firestore.rules` | Règles de sécurité à coller dans la console Firebase |

Appli personnelle non officielle. Pokémon et les illustrations des cartes appartiennent à leurs auteurs.
