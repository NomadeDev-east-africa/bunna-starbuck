# Bunna House — site web · version 2

Même base technique et mêmes fonctionnalités que la version 1 (`../site`), design différent :
structure inspirée des grands sites de chaînes de café (fond blanc, blocs de couleur 50/50,
boutons « pilule », carte avec barre latérale et pastilles rondes, fiche produit sur bandeau
sombre, barre de commande en bas d'écran), aux couleurs de Bunna House (jaune du logo, noir torréfié).
Police : Figtree. Couleurs : `@theme` de `src/app/globals.css`.

Site de Bunna House (café de spécialité & boulangerie, Djibouti).
Next.js 16 · React 19 · Tailwind CSS 4 · Motion · Lenis.

## Développement

```bash
npm install
npm run dev        # http://localhost:3000
```

## Déploiement (Hostinger, hébergement Node.js)

- Version de Node : **20.9 ou plus** (22 recommandé)
- Commande d'installation : `npm install`
- Commande de build : `npm run build`
- Commande de démarrage : `npm start`
- Les images sont servies sans l'optimiseur Next.js (`images.unoptimized` dans `next.config.ts`).

## Où modifier le contenu

- `src/data/seed.ts` : cafés, prix, pâtisseries, plats, maisons (provisoire, en attendant la base de données)
- `src/lib/catalog.ts` : couche d'accès aux données (à rebrancher sur la base de données)
- `src/lib/site.ts` : numéro WhatsApp
- `src/data/content.ts` : textes partagés (chiffres, étapes « De l'arbre à la tasse »)
- `public/images/` : photos
