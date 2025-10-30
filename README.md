# SportConnect

SportConnect est une application mobile innovante dédiée à l'organisation des rencontres sportives et des tournois, avec un suivi statistique avancé basé sur les évaluations des participants.

## 🎯 Focus de Développement Actuel

**Le développement est actuellement concentré sur l'application mobile React Native.**

Le projet est organisé comme suit :
- `mobile/` : **Application mobile React Native (Expo)** - *Développement actif*
- `web/` : Application web React - *Non prioritaire pour le moment*
- `supabase/` : Backend Supabase avec PostgreSQL

## Prérequis

Pour développer l'application mobile :
- Node.js >= 18
- Expo CLI
- Supabase CLI (optionnel pour le développement local)
- Un émulateur Android ou un appareil physique

## 🚀 Démarrage Rapide

1. Cloner le repository
```bash
git clone https://github.com/Jawjaww/sport-connect.git
cd sport-connect
```

2. Installation des dépendances de l'application mobile
```bash
cd mobile
npm install
```

3. Configuration de l'environnement
```bash
# Copier le fichier d'exemple
cp .env.example .env

# Éditer .env avec vos configurations Supabase et Firebase
```

4. Lancer l'application
```bash
npm start
# ou
npx expo start
```

## 📱 Développement

### Application Mobile (Focus Principal)

```bash
cd mobile

# Lancer en mode développement
npm start

# Lancer sur Android
npm run android

# Lancer sur iOS (macOS uniquement)
npm run ios

# Vérifier les types TypeScript
npm run type-check

# Lancer les tests
npm test

# Générer la documentation
npm run docs
```

### Documentation Complète

Pour plus d'informations sur l'architecture et le développement :
- **Guide de développement mobile** : `mobile/README.md`
- **DevBook complet** : `DEVBOOK.md`
- **Documentation base de données** : `mobile/supabase/DATABASE_DOCUMENTATION.md`

## 📚 Stack Technique

- **React Native** 0.76.3 avec **Expo SDK 52**
- **TypeScript** 5.7 pour la sûreté des types
- **Supabase** pour l'authentification et la base de données
- **React Navigation** pour la navigation
- **React Native Paper** pour les composants UI Material Design
- **Expo Notifications** pour les notifications push
- **WatermelonDB** pour la base de données locale
- **React Query** pour la gestion du cache et des requêtes

## ✨ Fonctionnalités principales

- 👤 Gestion des utilisateurs et profils
- 👥 Création et gestion d'équipes
- ⚽ Organisation de matchs et tournois
- 📊 Système de notation et évaluations (5 dimensions)
- 📈 Statistiques détaillées des joueurs
- 🔔 Notifications en temps réel
- 🌙 Mode sombre/clair
- 📱 Interface optimisée pour mobile
- 💾 Fonctionnement offline avec synchronisation

## 🔒 Sécurité

- Authentification sécurisée via Supabase Auth
- Row Level Security (RLS) sur toutes les tables de la base de données
- Isolation complète des données entre équipes
- Stockage sécurisé des credentials avec Expo Secure Store
- Variables d'environnement pour les configurations sensibles

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/amazing-feature`)
3. Commit les changements (`git commit -m 'Add amazing feature'`)
4. Push vers la branche (`git push origin feature/amazing-feature`)
5. Ouvrir une Pull Request

## Licence

MIT
