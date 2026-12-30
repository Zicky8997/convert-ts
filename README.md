# De JavaScript à TypeScript avec React

Ce checkpoint reprend un composant fonctionnel et un composant de classe. La démonstration les réunit dans [App.tsx](src/App.tsx).

## Étapes de la conversion

1. Utiliser l’extension `.tsx` pour les fichiers qui contiennent du JSX. Activer le mode strict dans [tsconfig.json](tsconfig.json) pour détecter les erreurs de typage.
2. Dans [Greeting.tsx](src/components/Greeting.tsx), déclarer `GreetingProps` et l’appliquer au paramètre du composant. La propriété `name` est obligatoire. TypeScript accepte `<Greeting name="Eric" />` et refuse `<Greeting name={123} />`.
3. Dans [Counter.tsx](src/components/Counter.tsx), passer à `Component` le type des props puis celui de l’état. Le compteur ne reçoit aucune prop et son état contient un nombre initialisé à zéro.
4. Donner à `increment` le type de retour `void`. La fonction passée à `setState` calcule la prochaine valeur à partir de l’état précédent.
5. Typer le résultat de `render` avec `ReactNode`. Dans le code initial, le saut de ligne après `return` provoquait un retour immédiat. Écrire `return (` sur une seule ligne permet de renvoyer le JSX.

## Lancer le projet

Avec Node.js 22.12+ ou 24 et npm, exécuter ces commandes à la racine du dépôt.

```sh
npm ci
npm run dev
```

Ouvrir l’adresse indiquée par Vite. La page doit afficher **Hello, Eric!** et **Count: 0**. Cliquer trois fois sur **Increment** et vérifier que le compteur affiche **Count: 3**.

Pour vérifier les types et compiler le projet, exécuter `npm run build`.
