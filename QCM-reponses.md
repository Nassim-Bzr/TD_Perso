# ✅ QCM React Native — Réponses (Note 1)

| # | Réponse | Justification en une ligne |
|---|---------|----------------------------|
| 1 | **C** — `<Text>` | Seul composant qui affiche du texte en React Native (pas de balises HTML). |
| 2 | **B** — `column` | Contrairement au web (row), RN empile verticalement par défaut. |
| 3 | **C** — `3` | Chaque appui fait `setN(n + 1)` : 0 → 1 → 2 → 3 après trois appuis. |
| 4 | **C** — `useEffect` | C'est le hook des effets de bord après le rendu (appels réseau au montage). |
| 5 | **C** — une seule fois, au montage | Tableau de dépendances vide = aucun re-déclenchement. |
| 6 | **C** — `<FlatList>` | Rendu « paresseux » : ne monte que les éléments visibles (recyclage). |
| 7 | **B** — `keyExtractor` | Prop de FlatList qui retourne la clé unique de chaque item. |
| 8 | **B** — contrôlé | `value` + `onChangeText` : l'état React est la source de vérité du champ. |
| 9 | **C** — `navigation.navigate("Detail", { id: 42 })` | Nom d'écran + objet de paramètres. |
| 10 | **B** — `route.params` | Les paramètres reçus sont sur l'objet `route`, pas `navigation`. |
| 11 | **C** — `r.json()` | Méthode (asynchrone) de l'objet Response qui parse le corps JSON. |
| 12 | **B** — gérer les erreurs réseau | `fetch` peut rejeter (pas de connexion, timeout) : try/catch évite le crash. |
| 13 | **B** — `supabase.from("articles").select("*")` | Syntaxe du query builder supabase-js. |
| 14 | **A** — `.from("articles").insert({ titre: "X" })` | L'insertion se fait avec `.insert()`. |
| 15 | **B** — `{ data, error }` | Convention supabase-js : on teste toujours `error` avant d'utiliser `data`. |
| 16 | **B** — la clé « anon » (publique) | Conçue pour le client ; la sécurité réelle vient du RLS. La clé service reste secrète. |
| 17 | **B** — `auth.signInWithPassword({ email, password })` | Méthode officielle de connexion e-mail/mot de passe. |
| 18 | **B** — test fermé, 12 testeurs, 14 jours | Exigence Google Play pour les comptes développeur personnels récents. |
| 19 | **C** — Test interne | Piste disponible immédiatement (jusqu'à 100 testeurs), sans validation préalable. |
| 20 | **B** — EAS Build | Le service cloud d'Expo qui compile et produit l'.aab/.apk (Metro = bundler JS, Hermes = moteur JS). |

## 🧠 Moyens mnémotechniques express

- **RN ≠ web** : pas de `<div>/<p>` → `<View>/<Text>` ; flex par défaut en **colonne**.
- **Hooks** : état → `useState`, effet après rendu → `useEffect` (`[]` = au montage uniquement).
- **Listes** : longue liste = `FlatList` + `keyExtractor` (jamais `.map()` dans un ScrollView).
- **Navigation** : on **envoie** avec `navigate("Écran", { params })`, on **reçoit** avec `route.params`.
- **Supabase** : tout renvoie `{ data, error }` ; clé **anon** dans l'app, jamais la service.
- **Play Console** : perso récent = test fermé **12 testeurs / 14 jours** avant la prod ; partage immédiat = piste **Test interne** ; compilation cloud = **EAS Build**.
