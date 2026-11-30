# BeautyShop

## Application mobile (`app/`)

L’application se connecte directement à Firebase depuis Ionic/Capacitor. Elle n’a
pas besoin du serveur local `api/` pour afficher le catalogue ou les commandes.

### Configuration Firebase

1. Copier `app/.env.example` vers `app/.env` et compléter les variables avec la
   configuration de l’application Web Firebase (`apiKey`, `authDomain`, etc.).
2. Dans Firebase Console, activer **Authentication → E-mail/Mot de passe**.
3. Publier les règles du fichier `app/firestore.rules` dans **Firestore Database
   → Règles**.
4. Vérifier que Firestore contient les collections `categories` et `produits`.
   Les identifiants des documents de catégorie doivent être `CAT001`…`CAT005` et
   ceux des produits `PROD001`…; chaque produit référence sa catégorie par
   `categorie_id`.

Les nouvelles inscriptions utilisent Firebase Authentication et créent un
document `utilisateurs/{uid}`. Les commandes sont créées dans
`commandes/{id}` et appartiennent à l’utilisateur via `utilisateurId`. Le panier
reste enregistré localement sur le téléphone. Les chemins d’images du script de
migration (`/images/...`) sont associés aux images disponibles dans `app/public`.

L’API Node dans `api/` peut rester utilisée pour les essais antérieurs, mais
l’application mobile n’en dépend plus. Ne jamais intégrer
`serviceAccountKey.json` dans l’application : cette clé privée sert uniquement
aux scripts d’administration/migration exécutés côté serveur.

Commandes de développement depuis `app/` :

```sh
npm install
npm run dev
npm run build
```
