/**
 * Le parcours : six modules, dix-sept lecons.
 *
 * Les blocs sont des donnees, pas du HTML : la page de lecon sait les rendre,
 * et les figures parlent au meme moteur que les exercices. Une lecon ne peut
 * donc pas raconter autre chose que ce que l'application fait vraiment.
 *
 * Balisage accepte dans les textes : **gras** et `chiffres`.
 */

export const MODULES = [
  {
    id: 1,
    name: 'Le boulier',
    kanji: '算盤',
    about: "Reconnaitre l'instrument, y lire un nombre, l'y poser sans hesiter.",
  },
  {
    id: 2,
    name: 'Gestes directs',
    kanji: '基本',
    about: 'Ajouter et retirer quand les perles voulues sont libres.',
  },
  {
    id: 3,
    name: 'Compléments à 5',
    kanji: '小さい友達',
    about: 'Les petits amis : la perle de 5 remplace ce qui manque en bas.',
  },
  {
    id: 4,
    name: 'Compléments à 10',
    kanji: '大きい友達',
    about: 'Les grands amis : la tige de gauche prend le relais.',
  },
  {
    id: 5,
    name: 'Épreuves',
    kanji: '実技',
    about: 'Colonnes, multiplications, divisions : le boulier au travail.',
  },
  {
    id: 6,
    name: 'Anzan',
    kanji: '暗算',
    about: 'Fermer le boulier et continuer à calculer dessus.',
  },
]

export const LESSONS = [
  /* ---------------------------------------------------------------- 1 */
  {
    id: 'anatomie',
    module: 1,
    title: "Anatomie du soroban",
    kanji: '算盤',
    subtitle: "Cinq perles par tige, et une barre qui décide de tout.",
    minutes: 6,
    practice: ['read'],
    blocks: [
      {
        type: 'lead',
        text: "Un soroban n'est pas une calculatrice : c'est une mémoire. Il ne calcule rien à votre place, il retient pour vous le nombre en cours pendant que vos doigts le transforment. Tout l'apprentissage consiste à rendre ces transformations automatiques.",
      },
      {
        type: 'heading',
        text: 'La barre de calcul',
      },
      {
        type: 'prose',
        text: "Le cadre est traversé par une barre horizontale, le **hari** (梁). Elle sépare chaque tige en deux : une perle au-dessus, quatre perles en dessous. Cette barre est la seule règle de lecture du boulier.",
      },
      {
        type: 'rule',
        title: 'La règle unique',
        text: "Une perle ne compte que si elle **touche la barre**. Écartée de la barre, elle vaut zéro, où qu'elle se trouve.",
      },
      {
        type: 'prose',
        text: "La perle du haut, le **godama** (五珠), vaut `5`. Chacune des quatre perles du bas, les **ichidama** (一珠), vaut `1`. Une tige porte donc tous les chiffres de `0` à `9`, et rien de plus : c'est exactement ce qu'il faut pour écrire un nombre en base dix.",
      },
      {
        type: 'figure',
        value: 0,
        rods: 7,
        caption: "Boulier à zéro : la perle du haut est remontée, les quatre du bas sont descendues. Aucune ne touche la barre.",
      },
      {
        type: 'figure',
        value: 7,
        rods: 7,
        showDigits: true,
        caption: "Sept sur la tige des unités : la perle de 5 est descendue au contact, deux perles basses sont montées au contact. 5 + 1 + 1.",
      },
      {
        type: 'heading',
        text: "Les points d'unité",
      },
      {
        type: 'prose',
        text: "Sur la barre, un petit repère doré marque **une tige sur trois** en partant de la droite. Ce sont les **teiiten** (定位点). Ils découpent le boulier en tranches de mille, comme les espaces dans `1 234 567`. Choisissez-en un comme tige des unités, et tous les rangs sont fixés d'un coup.",
      },
      {
        type: 'pitfall',
        text: "Ne cherchez pas la « bonne » tige des unités : elle n'existe pas. C'est vous qui la décidez avant de commencer, en général le point d'unité le plus à droite qui laisse assez de place à gauche pour le résultat.",
      },
      {
        type: 'heading',
        text: 'Les doigts',
      },
      {
        type: 'list',
        items: [
          "Le **pouce** ne fait qu'une chose : monter les perles basses vers la barre.",
          "L'**index** fait tout le reste : descendre les perles basses, et faire monter ou descendre la perle de 5.",
          "Les autres doigts ne touchent jamais le boulier. Deux doigts suffisent, et cette économie est ce qui rend le geste rapide.",
        ],
      },
      {
        type: 'prose',
        text: "Pour remettre à zéro, on passe l'index le long de la barre de gauche à droite : les perles hautes remontent. Puis on incline légèrement le boulier vers soi, et les perles basses redescendent seules.",
      },
    ],
  },

  /* ---------------------------------------------------------------- 2 */
  {
    id: 'lire',
    module: 1,
    title: 'Lire un nombre',
    kanji: '読み取り',
    subtitle: "Additionner de tête ce que les doigts ont déjà écrit.",
    minutes: 5,
    practice: ['read'],
    blocks: [
      {
        type: 'lead',
        text: "Lire un boulier, c'est lire tige par tige, de gauche à droite, comme un nombre écrit. Sur chaque tige, on ajoute la perle du haut si elle touche la barre, puis on compte les perles basses au contact.",
      },
      {
        type: 'figure',
        value: 4062,
        rods: 7,
        showDigits: true,
        showPlaces: true,
        caption: "Quatre-mille-soixante-deux. La tige des centaines est vide : ce zéro compte, il tient le rang.",
      },
      {
        type: 'rule',
        title: 'Lire une tige',
        text: "**perle du haut au contact ? 5. Plus une unité par perle basse au contact.** Aucune addition plus compliquée n'intervient jamais dans la lecture.",
      },
      {
        type: 'heading',
        text: 'Les tiges vides tiennent le rang',
      },
      {
        type: 'prose',
        text: "Une tige sans perle au contact vaut `0`, et ce zéro est aussi important que les autres chiffres. À gauche du premier chiffre significatif, en revanche, les tiges vides ne s'écrivent pas : `0 0 4 0 6 2` se lit `4 062`.",
      },
      {
        type: 'figure',
        value: 90007,
        rods: 7,
        showDigits: true,
        caption: "Trois tiges vides au milieu : quatre-vingt-dix-mille-sept.",
      },
      {
        type: 'pitfall',
        text: "L'erreur la plus fréquente au début est de lire une perle basse restée à mi-course comme si elle comptait. Sur un vrai soroban, la perle est au contact ou au repos, jamais entre les deux — le doigt va toujours jusqu'au bout du geste.",
      },
      {
        type: 'heading',
        text: 'À vous',
      },
      {
        type: 'prose',
        text: "Le boulier ci-dessous est manipulable. Touchez les perles, et vérifiez que le nombre affiché correspond à ce que vous lisez. Au clavier, chaque tige accepte un chiffre directement : sélectionnez-la et tapez `0` à `9`.",
      },
      {
        type: 'playground',
        value: 3141,
        rods: 7,
        caption: "Terrain d'essai. Les flèches déplacent la sélection, les chiffres posent une valeur.",
      },
    ],
  },

  /* ---------------------------------------------------------------- 3 */
  {
    id: 'poser',
    module: 1,
    title: 'Poser un nombre',
    kanji: '置き方',
    subtitle: "Du chiffre entendu au geste, sans passer par la réflexion.",
    minutes: 5,
    practice: ['write', 'read'],
    blocks: [
      {
        type: 'lead',
        text: "Poser un nombre est l'opération inverse de la lecture, et c'est celle qui doit devenir un réflexe : tant que vous décomposez `7` en « cinq et deux » consciemment, vous ne pourrez pas calculer vite.",
      },
      {
        type: 'heading',
        text: 'Les neuf formes',
      },
      {
        type: 'prose',
        text: "Il n'y a que neuf configurations à connaître, et elles se rangent en deux familles : de `1` à `4`, seules les perles basses travaillent ; de `5` à `9`, la perle du haut descend et les perles basses complètent.",
      },
      {
        type: 'digitStrip',
        caption: "Les neuf chiffres sur une tige. Remarquez la coupure entre 4 et 5 : c'est là que la perle du haut entre en jeu.",
      },
      {
        type: 'rule',
        title: 'Le pouce et l’index',
        text: "Les perles basses **montent au pouce** et **descendent à l'index**. La perle de 5 se déplace **toujours à l'index**, dans les deux sens.",
      },
      {
        type: 'prose',
        text: "Pour `7`, le geste est simultané : l'index descend la perle de 5 pendant que le pouce monte deux perles basses. Ce mouvement en pince est le geste fondamental du soroban — on l'appelle parfois le geste « à deux doigts ».",
      },
      {
        type: 'heading',
        text: 'Poser un nombre entier',
      },
      {
        type: 'prose',
        text: "On pose **de gauche à droite**, du rang le plus élevé vers les unités, dans l'ordre où on lit le nombre à voix haute. Pour `4 062` : les milliers, les centaines (on ne touche à rien), les dizaines, les unités.",
      },
      {
        type: 'playground',
        value: 0,
        rods: 7,
        caption: "Posez 4 062, puis remettez à zéro et posez 50 908. Le compteur en dessous vous dit ce que vous avez écrit.",
      },
      {
        type: 'pitfall',
        text: "Ne sautez pas les zéros du regard : comptez les tiges. Poser `4 62` au lieu de `4 062` décale tout le calcul d'un rang, et c'est une erreur qu'on ne voit plus une fois lancé.",
      },
    ],
  },

  /* ---------------------------------------------------------------- 4 */
  {
    id: 'add-directe',
    module: 2,
    title: 'Ajouter sans complément',
    kanji: '足す',
    subtitle: "Quand les perles nécessaires sont libres, il n'y a rien à calculer.",
    minutes: 6,
    practice: ['add-direct'],
    blocks: [
      {
        type: 'lead',
        text: "Le premier cas d'addition est aussi le plus simple : les perles qu'il faut pousser sont disponibles. Aucune technique, aucun complément — juste le geste.",
      },
      {
        type: 'prose',
        text: "Avant chaque addition, votre main pose la même question, si vite qu'elle finit par ne plus être une question : **est-ce que j'ai les perles ?**",
      },
      {
        type: 'rule',
        title: 'La question du geste direct',
        text: "Pour ajouter `1` à `4`, il faut une perle basse libre : `4` les occupe toutes les quatre, donc non. Pour ajouter `3` à `1`, il faut trois perles basses libres : il en reste trois, donc oui.",
      },
      {
        type: 'walkthrough',
        start: 2,
        term: 6,
        op: '+',
        rods: 4,
        title: '2 + 6, geste direct',
      },
      {
        type: 'prose',
        text: "Ici `2 + 6` ne pose aucun problème : la perle de 5 est libre et il reste deux perles basses. On descend la perle de 5 et on monte une perle basse — un seul mouvement de pince.",
      },
      {
        type: 'heading',
        text: 'Plusieurs rangs',
      },
      {
        type: 'prose',
        text: "Avec des nombres à plusieurs chiffres, on traite **une tige à la fois, en partant de la gauche**. C'est l'ordre japonais, et il a une raison : c'est aussi l'ordre dans lequel on entend et on dit les nombres, donc l'ordre dans lequel on pourra un jour calculer de tête.",
      },
      {
        type: 'walkthrough',
        start: 132,
        term: 241,
        op: '+',
        rods: 5,
        title: '132 + 241, rang par rang',
      },
      {
        type: 'pitfall',
        text: "Résistez à l'envie de commencer par les unités comme dans une addition posée sur papier. Le boulier n'a pas besoin de retenue anticipée : il gère les reports au moment où ils arrivent.",
      },
    ],
  },

  /* ---------------------------------------------------------------- 5 */
  {
    id: 'sub-directe',
    module: 2,
    title: 'Retirer sans complément',
    kanji: '引く',
    subtitle: "Le geste symétrique : on écarte ce qui touche la barre.",
    minutes: 5,
    practice: ['sub-direct'],
    blocks: [
      {
        type: 'lead',
        text: "Soustraire directement, c'est écarter de la barre les perles qu'on retire. La question change à peine : au lieu de « ai-je les perles libres ? », on demande **« ai-je les perles au contact ? »**",
      },
      {
        type: 'walkthrough',
        start: 8,
        term: 6,
        op: '-',
        rods: 4,
        title: '8 − 6, geste direct',
      },
      {
        type: 'prose',
        text: "Sur `8`, la perle de 5 et trois perles basses touchent la barre. Retirer `6` revient à remonter la perle de 5 et à descendre une perle basse : `−6 = −5 −1`. Ce n'est pas un complément, c'est simplement `6` écrit comme le boulier l'écrit.",
      },
      {
        type: 'rule',
        title: 'Retirer 6 à 9',
        text: "Retirer un chiffre de `6` à `9` demande **toujours** de remonter la perle de 5 puis de descendre le reste. C'est direct dès que la tige valait au moins ce chiffre.",
      },
      {
        type: 'walkthrough',
        start: 976,
        term: 431,
        op: '-',
        rods: 5,
        title: '976 − 431, rang par rang',
      },
      {
        type: 'pitfall',
        text: "Si vous vous retrouvez à vouloir écarter une perle qui n'est pas au contact, c'est que le geste n'est pas direct : il vous manque une technique. Les deux modules suivants ne servent qu'à ça.",
      },
    ],
  },

  /* ---------------------------------------------------------------- 6 */
  {
    id: 'perle-cinq',
    module: 2,
    title: 'Le seuil de la perle de 5',
    kanji: '五珠',
    subtitle: "Pourquoi 4 + 1 est plus difficile que 4 + 5.",
    minutes: 5,
    practice: ['add-direct', 'sub-direct'],
    blocks: [
      {
        type: 'lead',
        text: "Voici l'observation qui rend tout le reste du soroban compréhensible : la difficulté d'une addition ne dépend pas de la taille des nombres, mais de l'**état de la tige**.",
      },
      {
        type: 'prose',
        text: "`4 + 5` est direct : la perle de 5 est libre, on la descend. `4 + 1` ne l'est pas : les quatre perles basses sont déjà au contact, il n'en reste aucune. Un petit nombre peut donc être plus difficile qu'un grand.",
      },
      {
        type: 'figure',
        value: 4,
        rods: 4,
        showDigits: true,
        caption: "Quatre : toutes les perles basses sont prises. Ajouter 1 exige une technique ; ajouter 5 ne demande qu'un doigt.",
      },
      {
        type: 'rule',
        title: 'Ce qu’il faut regarder',
        text: "Sur une tige valant `v`, il reste **`4 − (v mod 5)`** perles basses libres. C'est ce nombre, et lui seul, qui décide si le geste est direct.",
      },
      {
        type: 'prose',
        text: "Le tableau ci-dessous se lit tige par tige : pour chaque valeur, combien de perles basses restent disponibles, et donc jusqu'où on peut ajouter directement.",
      },
      {
        type: 'thresholds',
        caption: "Ce que vous pouvez encore ajouter sans complément, selon la valeur de la tige.",
      },
      {
        type: 'prose',
        text: "Apprenez à voir cette colonne d'un coup d'œil. Quand elle devient une sensation plutôt qu'un calcul, vous êtes prêt pour les compléments.",
      },
    ],
  },

  /* ---------------------------------------------------------------- 7 */
  {
    id: 'petits-amis',
    module: 3,
    title: 'Les petits amis',
    kanji: '小さい友達',
    subtitle: "Deux nombres sont amis quand leur somme fait 5.",
    minutes: 6,
    practice: ['small-add'],
    blocks: [
      {
        type: 'lead',
        text: "Quand les perles basses manquent, la perle de 5 vient à la rescousse — mais elle apporte trop. On corrige en retirant la différence. Cette différence s'appelle le **petit ami** du nombre.",
      },
      {
        type: 'pairs',
        title: 'Les quatre paires à savoir par cœur',
        note: 'Ces paires doivent être plus rapides que la pensée. Elles reviennent dans chaque calcul.',
        rows: [
          [1, 4],
          [2, 3],
          [3, 2],
          [4, 1],
        ],
      },
      {
        type: 'rule',
        title: 'Le principe',
        text: "Ajouter `n`, c'est ajouter `5` puis retirer l'ami de `n`. Car `n = 5 − (5 − n)`. Retirer `n`, c'est retirer `5` puis rendre son ami.",
      },
      {
        type: 'prose',
        text: "Prenons `3 + 4`. Il ne reste qu'une perle basse libre, et il en faudrait quatre. Alors on descend la perle de 5, ce qui donnerait `8` — trop de `1`. On remonte donc une perle basse : `+4 = +5 −1`. Le résultat est `7`.",
      },
      {
        type: 'walkthrough',
        start: 3,
        term: 4,
        op: '+',
        rods: 4,
        title: '3 + 4 = +5 − 1',
        autoplay: false,
      },
      {
        type: 'heading',
        text: 'Le geste, pas le raisonnement',
      },
      {
        type: 'prose',
        text: "Sur l'instrument, ces deux mouvements n'en font qu'un : **l'index descend la perle de 5 et descend la perle basse dans le même appui**. C'est pour cela qu'on parle d'un geste et non d'un calcul en deux temps. Le raisonnement sert à comprendre ; ensuite, seule la main travaille.",
      },
      {
        type: 'pitfall',
        text: "Ne retenez pas quatre recettes séparées (« +1 = +5 −4 », « +2 = +5 −3 »...). Retenez une seule chose : **la perle de 5 apporte trop, je rends la différence**. Les quatre cas en découlent.",
      },
    ],
  },

  /* ---------------------------------------------------------------- 8 */
  {
    id: 'petits-amis-add',
    module: 3,
    title: 'Additionner avec un petit ami',
    kanji: '足す・小',
    subtitle: "Les quatre cas, et comment reconnaître le bon en un regard.",
    minutes: 7,
    practice: ['small-add'],
    blocks: [
      {
        type: 'lead',
        text: "Le petit ami sert exactement quand deux conditions sont réunies : les perles basses ne suffisent pas, **et** la perle de 5 est encore libre.",
      },
      {
        type: 'rule',
        title: 'Reconnaître le cas',
        text: "Sur une tige valant `v`, pour ajouter `n` (de `1` à `4`) : si `(v mod 5) + n ≤ 4`, c'est direct. Sinon, si `v + n ≤ 9`, c'est un **petit ami**. Sinon, il faudra un grand ami.",
      },
      {
        type: 'walkthrough',
        start: 4,
        term: 1,
        op: '+',
        rods: 4,
        title: '4 + 1 = +5 − 4',
      },
      {
        type: 'walkthrough',
        start: 2,
        term: 3,
        op: '+',
        rods: 4,
        title: '2 + 3 = +5 − 2',
      },
      {
        type: 'heading',
        text: 'Sur plusieurs rangs',
      },
      {
        type: 'prose',
        text: "Rien ne change : chaque tige est un petit monde indépendant tant qu'il n'y a pas de report. Ici, deux tiges demandent chacune un petit ami, et elles ne se gênent pas.",
      },
      {
        type: 'walkthrough',
        start: 44,
        term: 22,
        op: '+',
        rods: 4,
        title: '44 + 22, deux petits amis',
      },
      {
        type: 'pitfall',
        text: "Vérifiez toujours que la perle de 5 est **libre** avant de la descendre. Si elle est déjà au contact, le petit ami ne s'applique pas : vous êtes dans le cas du grand ami, que nous verrons au module suivant.",
      },
      {
        type: 'prose',
        text: "L'entraînement « Petits amis — addition » ne tire que des exercices où au moins un petit ami est nécessaire, et jamais de report. Vous pouvez donc travailler ce geste seul, sans être surpris.",
      },
    ],
  },

  /* ---------------------------------------------------------------- 9 */
  {
    id: 'petits-amis-sub',
    module: 3,
    title: 'Soustraire avec un petit ami',
    kanji: '引く・小',
    subtitle: "Relâcher la perle de 5, rendre la différence.",
    minutes: 6,
    practice: ['small-sub'],
    blocks: [
      {
        type: 'lead',
        text: "En soustraction, le petit ami sert quand il n'y a pas assez de perles basses au contact — mais que la perle de 5 est là. On la remonte, et comme on a retiré `5` au lieu de `n`, on rend l'ami.",
      },
      {
        type: 'rule',
        title: 'Le principe, en miroir',
        text: "Retirer `n`, c'est retirer `5` puis **ajouter** l'ami de `n`. Car `−n = −5 + (5 − n)`.",
      },
      {
        type: 'walkthrough',
        start: 6,
        term: 2,
        op: '-',
        rods: 4,
        title: '6 − 2 = −5 + 3',
      },
      {
        type: 'prose',
        text: "Sur `6`, une seule perle basse touche la barre : impossible d'en écarter deux. On remonte donc la perle de 5 — on a retiré `5`, c'est `3` de trop — et on monte trois perles basses. Reste `4`.",
      },
      {
        type: 'walkthrough',
        start: 75,
        term: 41,
        op: '-',
        rods: 4,
        title: '75 − 41, un petit ami sur les unités',
      },
      {
        type: 'pitfall',
        text: "Une soustraction n'est un petit ami que si la tige vaut au moins ce qu'on retire. Si `v < n`, il faudra emprunter à gauche : c'est un grand ami.",
      },
      {
        type: 'heading',
        text: 'Le test des deux sens',
      },
      {
        type: 'prose',
        text: "Un bon exercice d'appropriation : posez un nombre, ajoutez `3` avec un petit ami, puis retirez `3` avec un petit ami. Vous devez retrouver exactement votre point de départ, et sentir que les deux gestes sont le même mouvement inversé.",
      },
      {
        type: 'playground',
        value: 3,
        rods: 5,
        caption: "Posez 3, ajoutez 4, retirez 4. La main doit faire deux gestes symétriques.",
      },
    ],
  },

  /* ---------------------------------------------------------------- 10 */
  {
    id: 'grands-amis',
    module: 4,
    title: 'Les grands amis',
    kanji: '大きい友達',
    subtitle: "Deux nombres sont amis quand leur somme fait 10.",
    minutes: 6,
    practice: ['big-add'],
    blocks: [
      {
        type: 'lead',
        text: "Quand une tige est trop chargée pour recevoir ce qu'on ajoute, la solution ne se trouve plus sur cette tige : elle est **à gauche**. Ajouter `1` à la tige de gauche, c'est ajouter `10`. On corrige ensuite en retirant le complément à `10`.",
      },
      {
        type: 'pairs',
        title: 'Les neuf paires à savoir par cœur',
        note: "Ce sont les compléments à 10. Ils sont au cœur du calcul mental, bien au-delà du boulier.",
        rows: [
          [1, 9],
          [2, 8],
          [3, 7],
          [4, 6],
          [5, 5],
          [6, 4],
          [7, 3],
          [8, 2],
          [9, 1],
        ],
      },
      {
        type: 'rule',
        title: 'Le principe',
        text: "Ajouter `n` : **`+10` sur la tige de gauche, puis `−(10 − n)` sur la tige courante**. Retirer `n` : `−10` à gauche, puis `+(10 − n)`.",
      },
      {
        type: 'prose',
        text: "C'est le report et l'emprunt de l'école primaire, mais rendus visibles : la retenue n'est plus un chiffre écrit en petit au-dessus de la colonne, c'est une perle qui bouge sur la tige d'à côté.",
      },
      {
        type: 'walkthrough',
        start: 8,
        term: 7,
        op: '+',
        rods: 4,
        title: '8 + 7 = +10 − 3',
      },
      {
        type: 'prose',
        text: "Sur `8`, ajouter `7` est impossible sur place. On ajoute donc `1` aux dizaines, puis on retire `3` — l'ami de `7` — aux unités. On lit `15`, sans jamais avoir « posé » l'addition.",
      },
      {
        type: 'pitfall',
        text: "L'ordre compte pour la main, pas pour le résultat : on ajoute **toujours le report d'abord**. Commencer par retirer le complément vous laisserait, l'espace d'un instant, devant une tige impossible à vider.",
      },
    ],
  },

  /* ---------------------------------------------------------------- 11 */
  {
    id: 'grands-amis-add',
    module: 4,
    title: 'Le report en chaîne',
    kanji: '繰り上がり',
    subtitle: "Quand la tige de gauche est pleine elle aussi.",
    minutes: 7,
    practice: ['big-add'],
    blocks: [
      {
        type: 'lead',
        text: "Un report demande une perle à la tige de gauche. Mais si cette tige vaut déjà `9`, elle ne peut rien recevoir : elle doit à son tour emprunter à sa voisine. Le report se propage.",
      },
      {
        type: 'walkthrough',
        start: 99,
        term: 1,
        op: '+',
        rods: 4,
        title: '99 + 1, report en chaîne',
      },
      {
        type: 'prose',
        text: "Le boulier gère cela sans effort particulier : chaque tige applique la même règle qu'elle vient de recevoir. C'est la même mécanique répétée, pas une règle nouvelle.",
      },
      {
        type: 'rule',
        title: 'Ce qui se répète',
        text: "Ajouter `1` à une tige valant `9` : `+10` à gauche, `−9` sur place. Et si la tige de gauche vaut `9` aussi, on recommence, un cran plus loin.",
      },
      {
        type: 'heading',
        text: 'Additions à plusieurs rangs',
      },
      {
        type: 'prose',
        text: "En pratique, on additionne rang par rang depuis la gauche, et les reports partent vers une zone déjà traitée. Cela paraît contre-intuitif la première fois, puis cela devient l'avantage principal de la méthode : le résultat se construit dans l'ordre où on le lira.",
      },
      {
        type: 'walkthrough',
        start: 687,
        term: 456,
        op: '+',
        rods: 5,
        title: '687 + 456, trois reports',
      },
      {
        type: 'pitfall',
        text: "Prévoyez toujours une tige libre à gauche du nombre le plus long. Une addition qui déborde du cadre est une addition perdue : sur un vrai soroban, il n'y a pas de tige supplémentaire.",
      },
      {
        type: 'prose',
        text: "Au niveau « Vif », l'entraînement tire des nombres à trois et quatre chiffres. Utilisez le bouton **Montrer le geste** dès qu'un tirage vous résiste : vous verrez exactement où le report est parti.",
      },
    ],
  },

  /* ---------------------------------------------------------------- 12 */
  {
    id: 'grands-amis-sub',
    module: 4,
    title: "L'emprunt",
    kanji: '繰り下がり',
    subtitle: "Prendre 10 à gauche pour pouvoir rendre à droite.",
    minutes: 6,
    practice: ['big-sub'],
    blocks: [
      {
        type: 'lead',
        text: "Quand la tige vaut moins que ce qu'on retire, on emprunte `10` à sa voisine de gauche, puis on rend le complément sur place.",
      },
      {
        type: 'walkthrough',
        start: 13,
        term: 8,
        op: '-',
        rods: 4,
        title: '13 − 8 = −10 + 2',
      },
      {
        type: 'prose',
        text: "Sur `13`, retirer `8` des unités est impossible : la tige ne vaut que `3`. On retire donc `1` aux dizaines et on ajoute `2` — l'ami de `8` — aux unités. Il reste `5`.",
      },
      {
        type: 'rule',
        title: 'Le principe',
        text: "Retirer `n` quand `v < n` : **`−10` à gauche, puis `+(10 − n)` sur place**.",
      },
      {
        type: 'heading',
        text: "L'emprunt en chaîne",
      },
      {
        type: 'prose',
        text: "Comme le report, l'emprunt se propage : si la tige de gauche vaut `0`, elle ne peut rien prêter et doit elle-même emprunter. C'est le cas fameux de `1 000 − 1`.",
      },
      {
        type: 'walkthrough',
        start: 1000,
        term: 1,
        op: '-',
        rods: 5,
        title: '1 000 − 1, emprunt en chaîne',
      },
      {
        type: 'pitfall',
        text: "Sur les chaînes longues, comptez les tiges avant de partir. Beaucoup d'erreurs viennent d'un emprunt fait deux tiges trop loin, et le boulier, lui, ne proteste pas.",
      },
    ],
  },

  /* ---------------------------------------------------------------- 13 */
  {
    id: 'amis-combines',
    module: 4,
    title: 'Les amis combinés',
    kanji: '合成',
    subtitle: "Le cas où les deux compléments se rencontrent.",
    minutes: 7,
    practice: ['combined'],
    blocks: [
      {
        type: 'lead',
        text: "Il reste un cas, le plus complet : après avoir ajouté `10` à gauche, il faut retirer un complément que les perles basses ne peuvent pas fournir. On enchaîne alors un grand ami et un petit ami.",
      },
      {
        type: 'walkthrough',
        start: 8,
        term: 6,
        op: '+',
        rods: 4,
        title: '8 + 6 = +10 − 5 + 1',
      },
      {
        type: 'prose',
        text: "Sur `8`, ajouter `6` demande `+10 −4`. Mais retirer `4` de `8` est impossible directement : seules trois perles basses touchent la barre. On remonte donc la perle de 5 et on rend `1`. Le geste complet est `+10 −5 +1`, et le résultat `14`.",
      },
      {
        type: 'rule',
        title: 'Comment le reconnaître',
        text: "Après le report, regardez la tige : si le complément à retirer dépasse le nombre de perles basses au contact, il faut passer par la perle de 5. C'est le seul supplément à retenir.",
      },
      {
        type: 'walkthrough',
        start: 12,
        term: 7,
        op: '-',
        rods: 4,
        title: '12 − 7 = −10 + 5 − 2',
      },
      {
        type: 'prose',
        text: "En soustraction, le mécanisme se retourne : `−10` à gauche, puis il faut rendre `3` alors qu'il n'y a pas trois perles basses libres — on descend la perle de 5 et on retire `2`.",
      },
      {
        type: 'pitfall',
        text: "Ce cas est celui qu'on rate le plus longtemps, parce qu'il ressemble aux deux précédents. La parade est mécanique : après tout report, **relisez la tige** avant de retirer le complément.",
      },
      {
        type: 'prose',
        text: "Avec ce cas, vous avez vu **toutes** les additions et soustractions possibles sur un soroban. Il n'existe littéralement rien d'autre : quatre situations, et n'importe quel nombre de rangs.",
      },
    ],
  },

  /* ---------------------------------------------------------------- 14 */
  {
    id: 'mitori',
    module: 5,
    title: 'La colonne de nombres',
    kanji: '見取り算',
    subtitle: "L'épreuve reine : sommer une colonne sans jamais s'arrêter.",
    minutes: 6,
    practice: ['series'],
    blocks: [
      {
        type: 'lead',
        text: "Le **mitori-zan** est l'exercice de base de toutes les écoles de soroban : une colonne de nombres, parfois mêlée de soustractions, qu'on additionne d'un seul élan. C'est là que la technique devient vitesse.",
      },
      {
        type: 'prose',
        text: "Rien de nouveau à apprendre : chaque ligne est une addition ou une soustraction que vous savez déjà faire. Ce qui change, c'est qu'il n'y a **aucun résultat intermédiaire à retenir** — le boulier le garde pour vous. C'est exactement ce qui rend l'instrument supérieur au papier sur ce type de calcul.",
      },
      {
        type: 'walkthrough',
        start: 0,
        terms: [37, 45, -12, 68],
        rods: 5,
        title: '37 + 45 − 12 + 68',
      },
      {
        type: 'rule',
        title: 'La discipline du mitori-zan',
        text: "On ne relit jamais le boulier en cours de colonne. On lit la ligne suivante, on la pose, on passe. **Le seul regard sur les perles est le dernier.**",
      },
      {
        type: 'heading',
        text: 'Le rythme',
      },
      {
        type: 'list',
        items: [
          "L'œil est **toujours en avance** d'une ligne sur la main.",
          "Les rangs se traitent de gauche à droite, sans exception, pour que le geste soit toujours le même.",
          "Une erreur de lecture coûte moins cher qu'un arrêt : en concours, on termine la colonne, on ne recommence pas.",
        ],
      },
      {
        type: 'pitfall',
        text: "Si vous perdez le fil, ne cherchez pas où : reprenez la colonne depuis zéro. Chercher son erreur dans une colonne de dix lignes prend plus longtemps que de la refaire.",
      },
    ],
  },

  /* ---------------------------------------------------------------- 15 */
  {
    id: 'multiplication',
    module: 5,
    title: 'Multiplier',
    kanji: '掛け算',
    subtitle: "Des produits partiels, posés au bon rang.",
    minutes: 8,
    practice: ['multiply'],
    blocks: [
      {
        type: 'lead',
        text: "La multiplication au soroban repose sur une seule idée : `47 × 6` n'est pas une opération, c'est **deux** additions déguisées — `40 × 6` puis `7 × 6`. Le boulier se charge de les cumuler.",
      },
      {
        type: 'prose',
        text: "Vous devez connaître les tables jusqu'à `9 × 9` : le soroban ne les remplace pas. Il remplace la mise en colonnes, les retenues et la mémoire de travail — ce qui est déjà l'essentiel.",
      },
      {
        type: 'rule',
        title: 'La méthode',
        text: "On réserve une zone à droite pour le résultat. Pour chaque chiffre du multiplicande, du plus fort au plus faible, on multiplie par chaque chiffre du multiplicateur et on **ajoute le produit au rang correspondant**. Les rangs s'additionnent : dizaines × unités donne des dizaines.",
      },
      {
        type: 'heading',
        text: '47 × 6, en deux temps',
      },
      {
        type: 'prose',
        text: "D'abord `40 × 6 = 240`, qu'on pose. Puis `7 × 6 = 42`, qu'on ajoute. Le boulier passe de `240` à `282` avec une addition ordinaire, avec ses reports et ses compléments.",
      },
      {
        type: 'walkthrough',
        start: 0,
        terms: [240, 42],
        rods: 5,
        title: 'Les deux produits partiels de 47 × 6',
      },
      {
        type: 'prose',
        text: "À plusieurs chiffres au multiplicateur, le nombre de produits partiels augmente, mais rien d'autre ne change : `23 × 14` en donne quatre — `20×10`, `20×4`, `3×10`, `3×4` — qu'on cumule dans l'ordre.",
      },
      {
        type: 'walkthrough',
        start: 0,
        terms: [200, 80, 30, 12],
        rods: 5,
        title: 'Les quatre produits partiels de 23 × 14',
      },
      {
        type: 'pitfall',
        text: "L'erreur n'est presque jamais dans la table : elle est dans le **rang**. Avant d'ajouter un produit partiel, dites-vous à voix basse de quoi il s'agit — « quatre-vingts », pas « huit ».",
      },
    ],
  },

  /* ---------------------------------------------------------------- 16 */
  {
    id: 'division',
    module: 5,
    title: 'Diviser',
    kanji: '割り算',
    subtitle: "Combien de fois, à chaque rang, en descendant.",
    minutes: 8,
    practice: ['divide'],
    blocks: [
      {
        type: 'lead',
        text: "La division se conduit du rang le plus élevé vers les unités : à chaque étape, on demande combien de fois le diviseur tient dans ce qu'on a sous les yeux, on inscrit ce chiffre au quotient, et on retire le produit.",
      },
      {
        type: 'rule',
        title: 'La boucle',
        text: "**Combien de fois ? — j'inscris — je retire — je descends le rang suivant.** Quatre gestes, répétés jusqu'aux unités.",
      },
      {
        type: 'heading',
        text: '462 ÷ 6, pas à pas',
      },
      {
        type: 'list',
        items: [
          "`4` divisé par `6` : zéro fois. On regarde donc `46`.",
          "`46` divisé par `6` : sept fois, reste `4`. Le quotient commence par `7`, au rang des dizaines.",
          "On descend le `2` : `42` divisé par `6` fait sept, reste `0`. Le quotient est `77`.",
        ],
      },
      {
        type: 'prose',
        text: "Sur le boulier, le dividende est posé à droite et se **consomme** au fur et à mesure : on retire `42` puis `42`, et il ne reste rien. Le quotient s'écrit dans la zone de gauche. C'est ce double mouvement — une zone qui se vide, une autre qui se remplit — qui rend la division lisible.",
      },
      {
        type: 'walkthrough',
        start: 462,
        terms: [-420, -42],
        rods: 5,
        title: 'Le dividende se consomme : 462 − 420 − 42',
      },
      {
        type: 'prose',
        text: "L'entraînement ne propose que des divisions **exactes** : le quotient est toujours entier. C'est volontaire — tant que la boucle n'est pas automatique, un reste ne fait qu'ajouter du bruit.",
      },
      {
        type: 'pitfall',
        text: "Si le premier chiffre du dividende est plus petit que le diviseur, le quotient commence un rang plus bas. Poser le premier chiffre au mauvais rang décale tout le résultat d'un facteur dix.",
      },
    ],
  },

  /* ---------------------------------------------------------------- 17 */
  {
    id: 'anzan',
    module: 6,
    title: 'Le boulier mental',
    kanji: '暗算',
    subtitle: "Fermer l'instrument et continuer à s'en servir.",
    minutes: 6,
    practice: ['anzan'],
    blocks: [
      {
        type: 'lead',
        text: "L'**anzan** (暗算) est l'aboutissement de la méthode : on n'imagine pas le résultat, on imagine **le boulier**. Les perles bougent dans la tête exactement comme sous les doigts, avec les mêmes reports et les mêmes compléments.",
      },
      {
        type: 'prose',
        text: "Ce n'est pas un don. C'est ce qui arrive naturellement quand les gestes ont été répétés assez longtemps pour que la main sache les faire sans regarder — le geste se détache alors de l'objet.",
      },
      {
        type: 'rule',
        title: 'La progression',
        text: "Travaillez d'abord **les yeux fermés sur un vrai boulier**, puis avec les doigts en l'air, puis sans les mains. Chaque étape doit être confortable avant la suivante : brûler une marche ne fait que ramener au calcul verbal.",
      },
      {
        type: 'heading',
        text: 'Ce qui doit rester visuel',
      },
      {
        type: 'list',
        items: [
          "Le nombre de tiges, fixé d'avance : deux ou trois suffisent au début.",
          "La **position** des perles, pas leur valeur : on voit une image, on ne récite pas un chiffre.",
          "Le geste à venir. Si vous vous entendez dire « huit plus sept, quinze », vous ne faites plus d'anzan.",
        ],
      },
      {
        type: 'prose',
        text: "L'entraînement « Anzan » fait défiler les nombres à intervalle fixe et ne demande que la somme finale. Commencez au niveau Calme avec des nombres à un chiffre : la vitesse viendra du confort, jamais de l'effort.",
      },
      {
        type: 'pitfall',
        text: "Si l'image du boulier se brouille au troisième nombre, ce n'est pas un manque de concentration : c'est que les gestes ne sont pas encore automatiques. Retournez aux modules 3 et 4, l'anzan suivra tout seul.",
      },
    ],
  },
]

export const LESSON_BY_ID = Object.fromEntries(LESSONS.map((l) => [l.id, l]))

export function lessonsOfModule(moduleId) {
  return LESSONS.filter((l) => l.module === moduleId)
}

export function lessonNeighbours(lessonId) {
  const index = LESSONS.findIndex((l) => l.id === lessonId)
  return {
    index,
    previous: index > 0 ? LESSONS[index - 1] : null,
    next: index >= 0 && index < LESSONS.length - 1 ? LESSONS[index + 1] : null,
  }
}
