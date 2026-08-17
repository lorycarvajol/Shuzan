# Shuzan — École du soroban

Application web pour apprendre le calcul au boulier japonais : dix-sept leçons
progressives et un générateur d'exercices aléatoires ciblés.

```bash
npm install
npm run dev      # http://localhost:5183
npm run build    # bundle de production dans dist/
npm run check    # vérifie le moteur de calcul et les générateurs
```

Aucun serveur, aucun compte : la progression est stockée dans le `localStorage`
du navigateur. Le routage utilise un *hash router*, donc `dist/` peut être servi
depuis n'importe quel hébergement statique — ou même ouvert en `file://`.

## Ce qui fait tourner l'application

Tout part d'un seul moteur, `src/lib/technique.js`. Pour une tige valant `v` et
un chiffre `b` à ajouter ou retirer, il décide laquelle des quatre techniques du
soroban s'applique, et produit la suite de gestes élémentaires correspondante :

| Technique | Condition | Exemple |
| --- | --- | --- |
| `direct` | les perles voulues sont libres | `+3` |
| `small` — petit ami | plus assez de perles basses, perle de 5 libre | `+4 = +5 − 1` |
| `big` — grand ami | la tige déborde, report à gauche | `+7 = +10 − 3` |
| `combined` | report **puis** passage par la perle de 5 | `+6 = +10 − 5 + 1` |

Ce moteur sert trois usages, et c'est ce qui garantit la cohérence de l'ensemble :

- **Les exercices sont ciblés.** `src/lib/generators.js` tire au hasard, demande
  au moteur quelles techniques l'opération mobilise, et rejette le tirage s'il
  ne travaille pas la compétence choisie. Un exercice de « petits amis »
  contient donc toujours au moins un petit ami, et jamais de report.
- **Les solutions sont jouées, pas décrites.** `Walkthrough.jsx` déroule les
  gestes un par un sur le boulier — on voit le `+10` partir vers la gauche avant
  que le `−3` ne revienne sur les unités.
- **Les leçons ne peuvent pas mentir.** Les figures et démonstrations de
  `src/lib/curriculum.js` passent par le même moteur que les exercices.

## Vérification

`npm run check` est un vrai garde-fou, pas une formalité :

- les 180 plans possibles (10 valeurs de tige × 9 chiffres × 2 sens) sont
  vérifiés — somme des deltas correcte, et aucune tige ne sort de `0..9` à un
  instant intermédiaire ;
- 120 000 additions et soustractions aléatoires sur 9 tiges sont recalculées ;
- les 39 couples compétence × niveau sont contrôlés : réponse juste, technique
  visée effectivement présente, technique interdite absente, total intermédiaire
  jamais négatif.

## Avant une mise en ligne publique

Quatre documents légaux sont en place, accessibles depuis le pied de page et
sous `/#/informations/…` :

| Document | Route |
| --- | --- |
| Mentions légales | `/informations/mentions-legales` |
| Politique de confidentialité | `/informations/confidentialite` |
| Conditions d'utilisation | `/informations/conditions` |
| Déclaration d'accessibilité | `/informations/accessibilite` |

Identité de l'éditeur, adresse, contact et hébergeur sont renseignés. Les
coordonnées vivent dans `EDITOR_NAME` et `CONTACT_EMAIL` en tête de
`src/lib/legal.js` : une seule source, reprise aux cinq endroits où l'adresse de
contact apparaît. La politique de confidentialité, les conditions d'utilisation
et la déclaration d'accessibilité sont **complètes**.

### À reprendre à l'immatriculation de la SASU

L'éditeur est en cours de passage en **SASU**. Quatre lignes de la section
« Éditeur du site » portent donc la constante `PENDING` et affichent
« En cours de modification », accompagné d'une mention discrète « en attente » :

| Ligne | À l'immatriculation |
| --- | --- |
| Statut | `SASU au capital de … €` |
| SIREN ou SIRET | le numéro attribué |
| RCS et capital social | greffe d'immatriculation et montant du capital |
| TVA intracommunautaire | le numéro `FR…`, ou la mention de non-assujettissement |

Une SASU étant une société, **ces quatre lignes s'appliquent toutes** : elles
sont à remplir, aucune n'est à supprimer. Une note « Immatriculation en cours »
les explique publiquement ; elle sera à retirer en même temps.

Le fichier distingue trois états de valeur, pour que rien ne se perde :

| État | Rendu |
| --- | --- |
| valeur fournie | texte normal |
| `PENDING` + `pending: true` | italique discret, mention « en attente » |
| double accolade | vermillon, et bandeau « Document incomplet » sur la page |

Il ne reste **aucun** emplacement du troisième type : le bandeau rouge a disparu
de toutes les pages.

### Deux points à vérifier ou à arbitrer

- **Coordonnées d'OVH.** Reprises de l'information légale publique d'OVH SAS
  (2 rue Kellermann, 59100 Roubaix). À confirmer sur les mentions légales
  publiées par OVH le jour de la mise en ligne : l'entité et les coordonnées d'un
  hébergeur changent au fil de ses restructurations.
- **Google Fonts.** C'est aujourd'hui la **seule requête sortante** de
  l'application, et le seul transfert de données à un tiers : l'IP du visiteur
  part vers `fonts.gstatic.com`. La politique de confidentialité le déclare
  honnêtement, dans un encart marqué « à arbitrer ». Héberger les trois polices
  avec le site supprime le transfert, rend l'application utilisable hors ligne,
  et permet de remplacer toute la section 4 par une seule phrase :
  « L'application n'effectue aucune requête vers un service tiers. »

## Structure

```
src/
  lib/
    soroban.js      modèle : chiffres ↔ perles, rangs, points d'unité
    technique.js    le moteur : quelle technique, quels gestes
    generators.js   tirage des exercices par compétence et niveau
    curriculum.js   les six modules et dix-sept leçons (contenu en données)
    progress.js     progression et maîtrise, en localStorage
  components/
    Soroban.jsx     l'instrument (lecture seule ou manipulable)
    Walkthrough.jsx le lecteur pas-à-pas
    Layout.jsx      en-tête, navigation, apparence
  pages/            Home, Courses, Lesson, Train, Progression
  styles/           jetons de couleur et de typographie, base commune
```

## Notes d'interface

- Le boulier est manipulable à la souris et au clavier : flèches gauche/droite
  pour changer de tige, haut/bas pour incrémenter, `0`–`9` pour poser une
  valeur directement, `Retour arrière` pour vider la tige.
- Trois apparences : système, jour, nuit. L'instrument reste en laque sombre
  dans les deux thèmes.
- Les animations respectent `prefers-reduced-motion`.
- La couleur ne porte jamais une information seule : la valeur d'une perle vient
  de sa position, et le verdict d'un exercice est toujours écrit en mots.

## Palette

L'échelle traditionnelle des indigos japonais — 甕覗 *kamenozoki*, 浅葱 *asagi*,
縹 *hanada*, 藍 *ai*, 紺 *kon*, 留紺 *tomekon* — avec 山吹 *yamabuki* (or) pour
ce qui est juste et 朱 *shu* (vermillon) réservé aux seules erreurs. Les perles
gardent leur laque ambrée. Typographie : Zen Old Mincho, Zen Kaku Gothic New,
DM Mono.
