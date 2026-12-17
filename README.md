# journees-tech-FOAPA-Gianny
FOAPA GIANNY ROBERT

## Lancer le projet

```bash
# entrer à la racine du projet ensuite

npm install
npm run dev
```

## Corrections du composant `InfoPratique`

| Erreur constatée | Correction appliquée |
| --- | --- |
| Plusieurs éléments JSX étaient renvoyés sans élément parent unique. | Ajout d'une balise `<section>` autour de tout le contenu. |
| Le fichier exportait une fonction nommée au lieu d'une exportation compatible avec l'import utilisé pour le pied de page. | Ajout d'une exportation par défaut avec `export default function InfoPratique()`. |
| L'attribut HTML `for` n'est pas valide en JSX pour associer un label. | Utilisation de l'attribut JSX `htmlFor`. |
| L'entrée n'avait ni `name` ni champ visuel explicite. | Ajout de `name="question"` et d'un placeholder accessible. |
| La largeur et la hauteur de l'image n'étaient pas déclarées. | Ajout de `width="44"` et `height="44"` pour stabiliser la mise en page. |


