# Manifik — bon cadeau interactif

Site React + Vite, prêt à être déployé sur Vercel.

## Lancer en local

```bash
npm install
npm run dev
```

Puis ouvrir l'adresse affichée par Vite (généralement http://localhost:5173).

## Vérifier la version de production

```bash
npm run build
npm run preview
```

## Déployer sur Vercel

1. Décompresser le projet.
2. Envoyer le dossier dans un dépôt GitHub.
3. Sur https://vercel.com, choisir **Add New → Project** et importer le dépôt.
4. Vercel détecte Vite automatiquement. Garder :
   - Build Command : `npm run build`
   - Output Directory : `dist`
5. Cliquer sur **Deploy**.

Aucune variable d'environnement n'est nécessaire.

## Personnalisation

Le texte du bon cadeau est dans `src/main.jsx`.
Les couleurs, tailles et animations sont dans `src/style.css`.
L'image de l'invitation fournie est conservée dans `public/invitation-manifik.webp` comme référence visuelle ; l'interface est dessinée en CSS.
