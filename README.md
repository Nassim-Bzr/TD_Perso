# 📝 Mes notes — TD individuel React Native

Mini-application de prise de notes branchée à Supabase, réalisée pour le TD individuel
(Note 2). Expo + TypeScript + expo-router.

## ✅ Fonctionnalités (mapping avec le barème)

| Critère du barème | Où c'est fait |
|---|---|
| Le projet se lance, structure lisible /3 | `src/app` (2 écrans), `src/lib` (client + types), commentaires en français |
| Liste depuis la base (lecture) /4 | [src/app/index.tsx](src/app/index.tsx) — `select('*')` dans un `useEffect`, affichage en `FlatList` avec `keyExtractor` |
| Ajout fonctionnel /4 | champ titre + bouton → `insert({ titre })` → rechargement de la liste |
| Écran détail + navigation avec paramètre /4 | `router.push('/note/' + id)` → [src/app/note/[id].tsx](src/app/note/[id].tsx) + `useLocalSearchParams()` |
| États chargement / erreur / vide /2 | spinner, message d'erreur + bouton Réessayer, deux états vides (liste vide / recherche sans résultat) |
| Bonus (+2 max) | ✏️ modification du contenu, 🗑 suppression avec confirmation, 🔍 recherche, ↓ pull-to-refresh, 🎨 thème clair « papier » |

## 🚀 Lancement

1. **Base** : dans Supabase → SQL Editor → exécuter [supabase/notes.sql](supabase/notes.sql)
   (crée la table `notes` : id, titre, contenu, cree_le — utilisable dans un projet Supabase existant).
2. **Config** : `cp .env.example .env` puis remplir l'URL et la clé `anon`.
3. **Démarrer** :
   ```bash
   npm install
   npx expo start
   ```
   puis scanner le QR code avec Expo Go.

## 🧠 Points à savoir expliquer à l'oral

- **`useState`** : chaque donnée qui fait re-rendre l'écran (notes, chargement, erreur, saisie).
- **`useEffect(..., [])`** : le chargement initial s'exécute une seule fois au montage.
- **Champ contrôlé** : `value={titre}` + `onChangeText={setTitre}` — React est la source de vérité.
- **`FlatList`** : rendu performant (recyclage des lignes), `keyExtractor` fournit la clé unique.
- **Navigation** : expo-router, route dynamique `note/[id].tsx`, paramètre lu avec `useLocalSearchParams()`.
- **Supabase** : chaque appel renvoie `{ data, error }` → l'erreur pilote l'état d'erreur de l'écran.
- **Clé `anon`** : publique par conception ; le RLS est activé avec des policies ouvertes
  (pas d'auth demandée dans ce TD — dans le TP de groupe, on restreint avec `auth.uid()`).
# TD_Perso
