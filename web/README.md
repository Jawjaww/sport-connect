# SportConnect Web

Application web React pour SportConnect - Plateforme d'organisation des rencontres sportives et des tournois.

## Technologies utilisées

- React 18.2.0
- TypeScript 4.9.5
- Material-UI (MUI) 5.16.8
- React Router 6.18.0
- Supabase (base de données et authentification)
- Chart.js (visualisation des statistiques)

## Démarrage rapide

### Installation des dépendances

```bash
npm install
```

### Lancement en mode développement

```bash
npm start
```

L'application sera accessible sur [http://localhost:3000](http://localhost:3000)

### Build de production

```bash
npm run build
```

### Exécution des tests

```bash
npm test
```

## Structure du projet

```
web/
├── public/           # Fichiers statiques
├── src/
│   ├── components/   # Composants réutilisables
│   ├── pages/        # Pages de l'application
│   ├── contexts/     # Contexts React
│   ├── hooks/        # Hooks personnalisés
│   ├── services/     # Services (API, Firebase, Supabase)
│   ├── utils/        # Fonctions utilitaires
│   ├── types/        # Définitions TypeScript
│   ├── constants/    # Constantes
│   ├── App.tsx       # Composant racine
│   └── index.tsx     # Point d'entrée
└── package.json
```

## Fonctionnalités

- ✅ Authentification utilisateur (Supabase)
- ✅ Gestion d'équipes
- ✅ Organisation de tournois
- ✅ Statistiques et graphiques
- ✅ Notifications
- ✅ Paramètres utilisateur
- ✅ Mode sombre/clair (Material-UI)
- ✅ Interface responsive

## Configuration

Créez un fichier `.env` à la racine du projet web avec les variables suivantes :

```
REACT_APP_SUPABASE_URL=your_supabase_url
REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Scripts disponibles

- `npm start` - Lance le serveur de développement
- `npm run build` - Crée une build de production
- `npm test` - Lance les tests
- `npm run eject` - Éjecte de Create React App (irréversible)
