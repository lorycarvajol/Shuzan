/**
 * Les pages legales, en donnees.
 *
 * IMPORTANT — a lire avant toute mise en ligne publique.
 *
 * Tout ce qui depend du code de l'application est redige et exact : ce qui est
 * stocke, ou, pendant combien de temps, quelles requetes partent vers des tiers,
 * ce qui est fait pour l'accessibilite.
 *
 * Identite, adresse, contact et hebergeur sont renseignes. Les coordonnees de
 * l'editeur vivent dans EDITOR_NAME et CONTACT_EMAIL : une seule source, reprise
 * partout, pour qu'un changement d'adresse ne laisse pas d'ancienne valeur
 * oubliee dans un coin.
 *
 * Trois etats possibles pour une valeur :
 *
 *   valeur donnee      texte normal
 *   drapeau d'attente  la constante PENDING, affichee sobrement avec la mention
 *                      « en attente » (drapeau : pending, mis a vrai)
 *   double accolade    emplacement vide, affiche en vermillon, et la page affiche
 *                      un bandeau « Document incomplet » tant qu'il en subsiste.
 *                      Il n'en reste aucun.
 *
 * Les exemples ci-dessus sont volontairement decrits en mots plutot qu'ecrits
 * litteralement : une recherche de la syntaxe reelle ne doit ramener que du
 * contenu, jamais ce commentaire.
 *
 * A reprendre des l'immatriculation de la SASU : les quatre lignes `pending` de
 * la section « Editeur du site » (statut, SIREN, RCS et capital, TVA), et la note
 * « Immatriculation en cours » qui les explique, a supprimer a ce moment-la.
 *
 * Balisage : **gras**, `code`, et les emplacements decrits ci-dessus. Types de
 * blocs : prose, list, fields, note, warning.
 */

export const LEGAL_UPDATED = '17 août 2026'

/** Le seul emplacement de stockage utilise par l'application. */
export const STORAGE_KEY = 'shuzan.progress.v1'

/** Coordonnees de l'editeur : une seule source, reprise partout. */
export const EDITOR_NAME = 'Lory Carvajol'
export const CONTACT_EMAIL = 'lorycarvajolwebdev@gmail.com'

/**
 * Mention assumee publiquement pour les informations d'immatriculation, le temps
 * du passage en SASU. Ce n'est pas un oubli : c'est une valeur publiee a dessein,
 * et elle s'affiche donc sobrement, sans la couleur des erreurs. Cherchez cette
 * constante pour retrouver les lignes concernees une fois l'immatriculation
 * effective.
 */
export const PENDING = 'En cours de modification'

export const LEGAL_DOCS = [
  /* ---------------------------------------------------------------- */
  {
    id: 'mentions-legales',
    title: 'Mentions légales',
    eyebrow: 'Informations obligatoires',
    lead: "Ces informations sont exigées par l'article 6 III de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique.",
    sections: [
      {
        heading: "Éditeur du site",
        blocks: [
          {
            type: 'fields',
            rows: [
              { label: 'Nom ou dénomination sociale', value: EDITOR_NAME },
              { label: 'Statut', value: PENDING, pending: true },
              { label: 'Adresse', value: '16 rue du Temple, 73100 Aix-les-Bains, France' },
              { label: 'Adresse électronique', value: CONTACT_EMAIL },
              { label: 'Téléphone', value: '06 77 16 55 26' },
              { label: 'SIREN ou SIRET', value: PENDING, pending: true },
              { label: 'RCS et capital social', value: PENDING, pending: true },
              { label: 'TVA intracommunautaire', value: PENDING, pending: true },
            ],
          },
          {
            type: 'note',
            title: 'Immatriculation en cours',
            text: "L'éditeur est en cours de changement de forme juridique vers une **société par actions simplifiée unipersonnelle (SASU)**. Les mentions relatives à l'immatriculation — statut, numéro SIREN, RCS, capital social et numéro de TVA — seront complétées dès que celle-ci sera effective.",
          },
        ],
      },
      {
        heading: 'Responsable de la publication',
        blocks: [
          {
            type: 'fields',
            rows: [
              { label: 'Nom', value: EDITOR_NAME },
              { label: 'Contact', value: CONTACT_EMAIL },
            ],
          },
        ],
      },
      {
        heading: 'Hébergeur',
        blocks: [
          {
            type: 'fields',
            rows: [
              { label: 'Dénomination', value: 'OVH SAS' },
              { label: 'Adresse', value: '2 rue Kellermann, 59100 Roubaix, France' },
              { label: 'Téléphone', value: '1007 (depuis la France) ou +33 9 72 10 10 07' },
            ],
          }
        ],
      },
      {
        heading: 'Propriété intellectuelle',
        blocks: [
          {
            type: 'prose',
            text: "Le code source, les textes des leçons, la charte graphique et les illustrations du boulier sont la propriété de l'éditeur, sauf mention contraire. Toute reproduction ou réutilisation, totale ou partielle, est soumise à son autorisation préalable — ou aux termes de la licence sous laquelle il choisit de publier le projet.",
          },
          {
            type: 'prose',
            text: "La **méthode du soroban** elle-même ne fait l'objet d'aucun droit exclusif : c'est une technique de calcul relevant du domaine public, enseignée depuis des siècles. Seule la formulation propre à ce site est protégée.",
          },
          {
            type: 'prose',
            text: "Les polices de caractères utilisées — Zen Old Mincho et Zen Kaku Gothic New de Yoshimichi Ohira, et DM Mono — sont diffusées sous **SIL Open Font License 1.1**, qui en autorise l'usage sur ce site.",
          },
        ],
      },
      {
        heading: 'Signalement',
        blocks: [
          {
            type: 'prose',
            text: `Toute erreur pédagogique, tout contenu litigieux ou toute demande relative à ces mentions peut être signalé à ${CONTACT_EMAIL}.`,
          },
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'confidentialite',
    title: 'Politique de confidentialité',
    eyebrow: 'Données personnelles',
    lead: "Cette application n'a pas de serveur, pas de compte utilisateur et pas de base de données. Votre progression ne quitte jamais votre navigateur.",
    sections: [
      {
        heading: 'Le principe',
        blocks: [
          {
            type: 'prose',
            text: "Shuzan est une application entièrement exécutée dans votre navigateur. Elle **n'envoie aucune donnée d'usage** : ni vos réponses, ni vos scores, ni les leçons que vous lisez, ni votre adresse IP à un service d'analyse. Il n'existe aucun serveur applicatif susceptible de les recevoir.",
          },
        ],
      },
      {
        heading: 'Ce qui est enregistré sur votre appareil',
        blocks: [
          {
            type: 'prose',
            text: `L'application utilise le stockage local du navigateur (\`localStorage\`), sous une clé unique : \`${STORAGE_KEY}\`. Elle y conserve exactement :`,
          },
          {
            type: 'fields',
            rows: [
              { label: 'Leçons lues', value: "l'identifiant de chaque leçon atteinte et la date à laquelle elle l'a été" },
              { label: 'Par compétence', value: 'nombre de tentatives, de réponses justes, série en cours, meilleure série, et les quarante derniers résultats (juste ou faux)' },
              { label: 'Par jour', value: "nombre d'exercices faits et nombre de réponses justes" },
              { label: 'Totaux', value: "nombre d'exercices et de réponses justes depuis le début" },
              { label: 'Préférence', value: "l'apparence choisie : système, jour ou nuit" },
            ],
          },
          {
            type: 'prose',
            text: "Ces informations ne contiennent **ni nom, ni adresse électronique, ni identifiant de connexion**. Elles ne permettent pas de vous identifier, et rien ne les relie à un autre appareil ou à un autre navigateur que celui où vous travaillez.",
          },
        ],
      },
      {
        heading: 'Absence de cookies et de traceurs',
        blocks: [
          {
            type: 'prose',
            text: "L'application ne dépose **aucun cookie**, n'utilise aucun outil de mesure d'audience, aucune régie publicitaire et aucun bouton de réseau social. Le stockage local décrit ci-dessus est strictement nécessaire au fonctionnement du service que vous demandez — conserver votre progression — et n'a aucune finalité publicitaire ni statistique. À ce titre, il ne requiert pas votre consentement préalable.",
          },
        ],
      },
      {
        heading: 'Requêtes vers des tiers',
        blocks: [
          {
            type: 'warning',
            title: 'À arbitrer avant la mise en ligne',
            text: "Dans sa configuration actuelle, l'application charge ses polices de caractères depuis **Google Fonts** (`fonts.googleapis.com` et `fonts.gstatic.com`). Cette requête transmet à Google votre adresse IP, votre type de navigateur et la page consultée. C'est la seule requête sortante de l'application, et le seul transfert de données à un tiers.",
          },
          {
            type: 'prose',
            text: "Ce transfert a été jugé problématique par plusieurs autorités et juridictions européennes lorsqu'il a lieu sans consentement, précisément parce qu'il est évitable : les mêmes polices peuvent être **hébergées avec le site**, ce qui supprime toute requête vers un tiers. Si cette option est retenue, remplacez cette section par : « L'application n'effectue aucune requête vers un service tiers. »",
          },
        ],
      },
      {
        heading: "Journaux de l'hébergeur",
        blocks: [
          {
            type: 'prose',
            text: "Indépendamment de l'application, l'hébergeur OVH peut conserver des journaux de connexion contenant votre adresse IP, pour des raisons de sécurité et d'obligation légale. Ce traitement relève de sa propre politique de protection des données personnelles, publiée sur `ovhcloud.com`, et non de celle de ce site.",
          },
        ],
      },
      {
        heading: 'Durée de conservation',
        blocks: [
          {
            type: 'prose',
            text: "Les données restent sur votre appareil **aussi longtemps que vous les y laissez**. Il n'y a pas d'expiration automatique, parce qu'il n'y a personne pour la déclencher. Elles disparaissent lorsque vous videz le stockage de votre navigateur, lorsque vous utilisez la navigation privée et fermez la fenêtre, ou lorsque vous utilisez le bouton prévu à cet effet dans l'application.",
          },
        ],
      },
      {
        heading: 'Vos droits',
        blocks: [
          {
            type: 'prose',
            text: "Le règlement (UE) 2016/679 vous garantit un droit d'accès, de rectification, d'effacement, de limitation, de portabilité et d'opposition. Ici, ces droits ne nécessitent aucune démarche auprès de qui que ce soit :",
          },
          {
            type: 'list',
            items: [
              "**Accès et portabilité** — les données sont lisibles et exportables depuis les outils de développement de votre navigateur, sous la clé indiquée plus haut.",
              "**Effacement** — le bouton **« Effacer ma progression »**, en bas de la page Progression, supprime immédiatement et définitivement l'intégralité des données. Aucune copie n'existe ailleurs.",
              "**Opposition** — cesser d'utiliser l'application suffit : aucun traitement ne se poursuit en votre absence.",
            ],
          },
          {
            type: 'prose',
            text: `Pour toute question, vous pouvez écrire à ${CONTACT_EMAIL}. Vous pouvez également introduire une réclamation auprès de la Commission nationale de l'informatique et des libertés — CNIL, 3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07, \`cnil.fr\`.`,
          },
        ],
      },
      {
        heading: 'Utilisation par des enfants',
        blocks: [
          {
            type: 'prose',
            text: "Le soroban s'apprend souvent jeune, et cette application est utilisable par un enfant. Elle ne lui demande **aucune information personnelle**, ne lui propose aucun moyen de communiquer avec des tiers et ne contient aucune publicité. Aucun consentement parental n'est donc requis pour son usage.",
          },
        ],
      },
      {
        heading: 'Modifications',
        blocks: [
          {
            type: 'prose',
            text: `Cette politique peut être modifiée si l'application évolue. La date en tête de page indique sa dernière révision : ${LEGAL_UPDATED}.`,
          },
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'conditions',
    title: "Conditions d'utilisation",
    eyebrow: 'Cadre du service',
    lead: "Utiliser Shuzan vaut acceptation des conditions ci-dessous. Elles sont courtes : le service est gratuit, sans compte, et ne promet rien d'autre que d'enseigner correctement.",
    sections: [
      {
        heading: 'Objet',
        blocks: [
          {
            type: 'prose',
            text: "Shuzan est une application pédagogique gratuite consacrée au calcul au boulier japonais. Elle propose des leçons et un générateur d'exercices. Elle ne délivre aucun diplôme, aucune certification et n'est affiliée à aucune fédération de soroban.",
          },
        ],
      },
      {
        heading: 'Accès',
        blocks: [
          {
            type: 'prose',
            text: "L'accès est libre, gratuit et ne nécessite **aucune inscription**. L'éditeur ne garantit pas la disponibilité continue du service et peut le modifier, le suspendre ou l'arrêter à tout moment, sans préavis ni indemnité.",
          },
        ],
      },
      {
        heading: 'Contenu pédagogique',
        blocks: [
          {
            type: 'prose',
            text: "Les leçons et les corrections sont produites avec soin, et les techniques enseignées sont conformes à la pratique du soroban. Elles sont toutefois fournies **sans garantie de résultat** : la progression dépend de votre pratique. Si vous relevez une erreur, signalez-la — elle sera corrigée.",
          },
        ],
      },
      {
        heading: 'Vos données locales',
        blocks: [
          {
            type: 'prose',
            text: "Votre progression est enregistrée dans votre navigateur, et **nulle part ailleurs**. Il n'existe aucune sauvegarde de secours. Elle sera perdue si vous videz le stockage de votre navigateur, changez d'appareil ou de navigateur, ou naviguez en mode privé. L'éditeur ne peut ni la restaurer ni en être tenu responsable.",
          },
        ],
      },
      {
        heading: 'Usage autorisé',
        blocks: [
          {
            type: 'prose',
            text: "Vous pouvez utiliser l'application librement, y compris en classe ou en famille. Vous ne pouvez pas la reproduire, la rediffuser sous votre nom, en extraire les contenus pour les republier, ni en tirer un usage commercial sans l'accord de l'éditeur — sauf dans les termes d'une licence qu'il aurait explicitement accordée.",
          },
        ],
      },
      {
        heading: 'Responsabilité',
        blocks: [
          {
            type: 'prose',
            text: "L'application est fournie **en l'état**. L'éditeur ne saurait être tenu responsable d'un dommage indirect résultant de son usage, d'une indisponibilité, ni de la perte des données stockées localement. Aucune stipulation ci-dessus n'écarte les responsabilités que la loi rend impératives.",
          },
        ],
      },
      {
        heading: 'Droit applicable',
        blocks: [
          {
            type: 'prose',
            text: `Ces conditions sont régies par le droit français. En cas de litige, une solution amiable sera recherchée avant toute action, auprès de ${CONTACT_EMAIL}.`,
          },
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'accessibilite',
    title: "Déclaration d'accessibilité",
    eyebrow: 'Accessibilité',
    lead: "Une application qui apprend à compter doit être utilisable par tous ceux qui veulent apprendre. Voici ce qui est fait, et ce qui manque encore.",
    sections: [
      {
        heading: 'Portée de cette déclaration',
        blocks: [
          {
            type: 'prose',
            text: "L'obligation légale de conformité au **RGAA** pèse sur les services publics et les grandes entreprises. Elle ne s'impose pas à un projet de cette nature : cette déclaration est donc **volontaire**, et n'est pas le résultat d'un audit formel. Elle décrit honnêtement l'état réel de l'application.",
          },
        ],
      },
      {
        heading: 'Ce qui est en place',
        blocks: [
          {
            type: 'list',
            items: [
              "**Le boulier se manipule au clavier.** Chaque tige est atteignable par tabulation, les flèches gauche et droite changent de tige, les flèches haut et bas modifient la valeur, les touches `0` à `9` la posent directement, et `Retour arrière` remet la tige à zéro.",
              "**Chaque tige est annoncée** aux techniques d'assistance avec son rang — « tige des dizaines » — et sa valeur courante, via `role=\"spinbutton\"`.",
              "**La couleur ne porte jamais seule une information.** La valeur d'une perle vient de sa position par rapport à la barre, pas de sa teinte ; le résultat d'un exercice est toujours écrit en mots — « Juste », « Faux » — et pas seulement coloré.",
              "**Le focus est toujours visible**, avec un contour doré de deux pixels décalé du contenu.",
              "**Les animations respectent `prefers-reduced-motion`** : le déplacement des perles, la séquence d'ouverture et les apparitions sont neutralisés si votre système le demande.",
              "**Un lien d'évitement** permet d'aller directement au contenu depuis le début de la page.",
              "**Trois apparences** — système, jour, nuit — avec des contrastes de texte vérifiés dans les deux thèmes.",
              "**Structure sémantique** : un seul titre de niveau 1 par page, hiérarchie de titres continue, listes et tableaux réels, repères `header`, `main`, `nav` et `footer`.",
              "**Textes redimensionnables** : toutes les tailles sont exprimées en unités relatives et la mise en page tient jusqu'à 360 pixels de large.",
            ],
          },
        ],
      },
      {
        heading: 'Limites connues',
        blocks: [
          {
            type: 'list',
            items: [
              "**Cibles tactiles.** Sur téléphone, une perle mesure environ 32 pixels de large, en dessous des 44 pixels recommandés. La manipulation au doigt peut manquer de précision sur les petits écrans.",
              "**Lecture d'écran du boulier.** Le boulier reste un objet visuel complexe. Les tiges et les perles sont annoncées individuellement, mais aucun résumé parlé ne décrit la configuration d'ensemble ; le nombre affiché est toutefois toujours donné en clair à côté de l'instrument.",
              "**Exercices chronométrés.** L'épreuve d'anzan fait défiler les nombres à intervalle fixe, non réglable. Elle est inaccessible à qui a besoin de plus de temps — les autres compétences, elles, ne sont jamais chronométrées.",
              "**Absence d'audit.** Aucun test n'a été mené avec de vrais utilisateurs de lecteurs d'écran. Les affirmations ci-dessus décrivent l'intention du code, pas une conformité mesurée.",
            ],
          },
        ],
      },
      {
        heading: 'Signaler un obstacle',
        blocks: [
          {
            type: 'prose',
            text: `Si un élément vous empêche d'utiliser l'application, écrivez à ${CONTACT_EMAIL} en décrivant ce que vous tentiez de faire et l'outil que vous utilisez. Les obstacles d'accessibilité sont traités en priorité.`,
          },
        ],
      },
    ],
  },
]

export const LEGAL_BY_ID = Object.fromEntries(LEGAL_DOCS.map((d) => [d.id, d]))

/** Pour la navigation du pied de page. */
export const LEGAL_LINKS = LEGAL_DOCS.map((d) => ({ id: d.id, title: d.title }))
