import type { ModuleContent } from "../types";
import { day } from "./h";

export const m2: ModuleContent = {
  moduleId: "m2",
  activities: [
    // ───────────── Semaine 1 · Jour 4 ─────────────
    ...day("m2", 1, 4)
      .lesson({
        title: "La structure organisationnelle côté achats et stocks",
        level: "debutant",
        min: 25,
        objective: "Définir mandant, société, division, magasin, organisation d'achats et groupe d'acheteurs, et savoir comment ils se rattachent.",
        content: `## Pourquoi commencer par la structure ?

Avant de créer le moindre article ou la moindre commande, SAP doit savoir **comment l'entreprise est organisée**. La structure organisationnelle est le squelette du système : elle se définit au tout début du projet et se modifie très difficilement ensuite. Une erreur ici coûte cher.

## Les niveaux

| Niveau | Anglais | Rôle | Exemple |
|---|---|---|---|
| Mandant | Client | Le groupe entier, un environnement de données | 100 |
| Société | Company Code | Entité juridique qui publie un bilan | 1710 |
| Division | Plant | Site physique : usine, entrepôt, agence | 1710 |
| Magasin | Storage Location | Lieu de stockage à l'intérieur d'une division | 171A |
| Organisation d'achats | Purchasing Organization | Entité qui négocie avec les fournisseurs | 1710 |
| Groupe d'acheteurs | Purchasing Group | Un acheteur ou une équipe d'acheteurs | 001 |

## Les rattachements

- Une **division** appartient à **une seule société**. Une société peut avoir plusieurs divisions.
- Un **magasin** appartient à une seule division.
- Une **organisation d'achats** est affectée à une ou plusieurs divisions. Elle peut aussi être affectée à une société.
- Le **groupe d'acheteurs** n'est rattaché à rien : c'est une simple clé libre.

## Trois façons d'organiser les achats

1. **Spécifique à la division** : une organisation d'achats par site. Chaque usine achète pour elle-même.
2. **Par société** : une organisation d'achats pour toutes les divisions d'une société.
3. **Centrale (inter-sociétés)** : une organisation d'achats non affectée à une société, qui achète pour des divisions de plusieurs sociétés. Elle peut servir d'**organisation d'achats de référence** : ses contrats et conditions sont utilisables par les autres.

## Où cela se paramètre

Dans SPRO, **Structure de l'entreprise** comporte deux branches : **Définition** (créer les objets) puis **Affectation** (les relier).

| Action | T-code |
|---|---|
| Définir une division | OX10 |
| Définir un magasin | OX09 |
| Définir une organisation d'achats | OX08 |
| Affecter division à société | OX18 |
| Affecter organisation d'achats à société | OX01 |
| Affecter organisation d'achats à division | OX17 |
| Créer un groupe d'acheteurs | OME4 |

> Bonne pratique : on **copie** une division existante (fonction Copier, supprimer, contrôler) au lieu de la créer de zéro. La copie reprend des dizaines de tables dépendantes que l'on oublierait à la main.

## L'effet sur la valorisation

Le **périmètre de valorisation** est presque toujours la division : le même article peut avoir un prix différent dans deux divisions. Ce choix se fait une fois pour toutes (OX14).`,
        keyPoints: [
          "Société = entité juridique ; division = site physique ; magasin = lieu de stockage dans la division.",
          "Une division appartient à une seule société.",
          "L'organisation d'achats négocie ; elle est affectée à des divisions.",
          "SPRO, Structure de l'entreprise : d'abord Définition, ensuite Affectation.",
          "On copie une division existante plutôt que de la créer de zéro.",
        ],
      })
      .exercise({
        title: "Dessiner la structure achats d'un groupe",
        level: "debutant",
        min: 30,
        objective: "Traduire une organisation réelle en objets SAP et justifier ses choix.",
        context: `## Le client

Le groupe **Maghreb Électro** comprend :

- **Maghreb Électro Maroc SA** : une usine à Tanger, un entrepôt central à Casablanca.
- **Maghreb Électro France SAS** : une agence commerciale avec un petit entrepôt à Lyon.

L'usine de Tanger a un stock de matières premières et un stock de produits finis, dans deux bâtiments. Les achats de matières premières sont négociés par une équipe centrale à Casablanca pour tout le groupe. Les achats de fournitures de bureau sont faits localement par chaque site.`,
        steps: [
          "Listez les sociétés à créer.",
          "Listez les divisions et rattachez chacune à sa société.",
          "Proposez les magasins de l'usine de Tanger.",
          "Proposez le nombre d'organisations d'achats et leurs affectations.",
          "Proposez deux groupes d'acheteurs.",
          "Dessinez le tout sous forme d'arbre.",
        ],
        deliverable: "Un schéma en arbre et 5 lignes de justification sur le choix des organisations d'achats.",
        solution: `## Proposition

| Objet | Code | Rattachement |
|---|---|---|
| Société Maroc | MA01 | Mandant |
| Société France | FR01 | Mandant |
| Division Usine Tanger | TNG1 | MA01 |
| Division Entrepôt Casablanca | CAS1 | MA01 |
| Division Agence Lyon | LYO1 | FR01 |
| Magasin Matières premières | MP01 | TNG1 |
| Magasin Produits finis | PF01 | TNG1 |
| Organisation d'achats centrale | GRP0 | Aucune société ; affectée à TNG1, CAS1, LYO1 |
| Organisation d'achats locale Maroc | MA10 | MA01 ; affectée à TNG1, CAS1 |
| Organisation d'achats locale France | FR10 | FR01 ; affectée à LYO1 |
| Groupe d'acheteurs Matières | 010 | Libre |
| Groupe d'acheteurs Frais généraux | 020 | Libre |

## Justification

L'organisation centrale GRP0 n'est rattachée à aucune société, ce qui lui permet d'acheter pour les divisions des deux sociétés. Les contrats-cadres de matières premières y sont créés. Les organisations locales MA10 et FR10 traitent les achats du quotidien et peuvent utiliser les conditions de GRP0 si on la déclare comme organisation de référence.

> Une solution plus simple, avec une seule organisation d'achats centrale, est défendable si les achats locaux sont marginaux. En atelier, présentez toujours l'option simple d'abord : chaque organisation supplémentaire multiplie les données de base à maintenir.`,
        tips: ["Moins il y a d'objets de structure, plus le système est facile à maintenir. Ajoutez un niveau seulement s'il répond à un besoin de reporting, d'autorisation ou de prix."],
      })
      .quiz({
        title: "Quiz : structure achats et stocks",
        level: "debutant",
        min: 10,
        objective: "Valider les niveaux de structure MM et leurs rattachements.",
        questions: [
          {
            question: "À combien de sociétés une division peut-elle être affectée ?",
            options: ["Une seule", "Deux au maximum", "Autant que nécessaire", "Aucune, la division est indépendante"],
            answer: 0,
            explanation: "Une division appartient à une seule société, car son stock est valorisé au bilan d'une entité juridique. L'inverse est possible : une société a plusieurs divisions.",
            concept: "Rattachement division et société",
          },
          {
            question: "Quel objet représente une entité juridique qui publie un bilan ?",
            options: ["Le mandant", "La division", "La société", "L'organisation d'achats"],
            answer: 2,
            explanation: "La société (Company Code) est l'unité comptable légale. Le mandant représente le groupe, la division un site physique, et l'organisation d'achats une entité de négociation sans existence comptable.",
            concept: "Niveaux de structure MM",
          },
          {
            question: "Comment permettre à une organisation d'achats d'acheter pour des divisions de plusieurs sociétés ?",
            options: ["En l'affectant à toutes les sociétés", "En ne l'affectant à aucune société, puis en l'affectant aux divisions", "En créant un groupe d'acheteurs par société", "C'est impossible dans SAP"],
            answer: 1,
            explanation: "Une organisation d'achats ne peut être affectée qu'à une société au plus. Pour acheter en inter-sociétés, on ne l'affecte à aucune et on la relie directement aux divisions concernées. Le groupe d'acheteurs n'a aucun lien avec la structure.",
            concept: "Organisation d'achats centrale",
          },
          {
            question: "Quelle est la bonne pratique pour créer une nouvelle division ?",
            options: ["La créer de zéro dans OX10", "Copier une division existante", "La créer directement en production", "La créer depuis la fiche article"],
            answer: 1,
            explanation: "La fonction de copie reprend toutes les tables dépendantes (magasins, paramètres MRP, etc.). Une création de zéro laisse de nombreux paramètres manquants. On ne paramètre jamais en production, et la fiche article ne crée pas de division.",
            concept: "Création de division par copie",
          },
        ],
      })
      .done(),

    // ───────────── Semaine 1 · Jour 5 ─────────────
    ...day("m2", 1, 5)
      .lesson({
        title: "La structure côté ventes et le guide de paramétrage",
        level: "debutant",
        min: 30,
        objective: "Définir organisation commerciale, canal de distribution, secteur d'activité, domaine commercial et poste d'expédition, et se repérer dans SPRO.",
        content: `## Les objets de structure SD

| Objet | Anglais | Rôle | Exemple |
|---|---|---|---|
| Organisation commerciale | Sales Organization | Entité qui vend, responsable juridiquement de la vente | 1710 |
| Canal de distribution | Distribution Channel | Par quel chemin le produit atteint le client | 10 Vente directe, 20 Grossistes |
| Secteur d'activité | Division | Famille de produits | 00 Commun, 01 Éclairage |
| Domaine commercial | Sales Area | Combinaison des trois ci-dessus | 1710 / 10 / 00 |
| Agence commerciale, groupe de vendeurs | Sales Office, Sales Group | Organisation interne des équipes de vente | Agence Sud |
| Poste d'expédition | Shipping Point | Lieu d'où partent les livraisons | 1710 |

Attention au vocabulaire : en anglais, **Plant** est la division (le site) et **Division** est le secteur d'activité. C'est le piège classique des écrans traduits.

## Le domaine commercial, clé de tout SD

Presque toutes les données SD dépendent du **domaine commercial** : les données de vente du client, les prix, les types de documents autorisés. Un client créé pour le domaine 1710/10/00 ne peut pas recevoir de commande dans 1710/20/00 tant qu'il n'y a pas été étendu.

## Les rattachements

- Une organisation commerciale appartient à **une seule société**.
- Un canal de distribution et un secteur d'activité sont affectés à l'organisation commerciale ; on déclare ensuite les combinaisons valides (domaines commerciaux).
- Une **division** (site) est affectée à un couple organisation commerciale et canal : c'est ce qui autorise la vente depuis ce site.
- Un poste d'expédition est affecté à une ou plusieurs divisions.

| Action | T-code |
|---|---|
| Définir organisation commerciale | OVX5 |
| Définir canal de distribution | OVXI |
| Définir secteur d'activité | OVXB |
| Affecter organisation commerciale à société | OVX3 |
| Constituer le domaine commercial | OVXG |
| Affecter organisation commerciale, canal et division | OVX6 |
| Définir et affecter poste d'expédition | OVXD, OVXC |

## Se repérer dans SPRO

**SPRO**, puis **IMG de référence SAP**, ouvre l'arbre de paramétrage. Les branches utiles pour vous :

- **Structure de l'entreprise** : définition et affectation.
- **Gestion des articles** (Materials Management) : achats, gestion des stocks, contrôle des factures.
- **Administration des ventes** (Sales and Distribution) : données de base, ventes, facturation, fonctions de base (prix, partenaires).
- **Logistics Execution** : expédition.

À côté de chaque ligne : l'icône **lunettes** ouvre la documentation, l'icône **horloge** exécute l'activité. Le paramétrage se range dans un **ordre de transport de type customizing**, que le système vous demande à la première sauvegarde.

> Astuce : dans SPRO, Ctrl+F cherche un mot dans tout l'arbre. Et depuis un écran de paramétrage, Système, Statut donne le nom de la table de customizing.`,
        keyPoints: [
          "Domaine commercial = organisation commerciale + canal de distribution + secteur d'activité.",
          "Les données client, les prix et les documents SD dépendent du domaine commercial.",
          "Une organisation commerciale appartient à une seule société.",
          "Plant = division (site) ; Division = secteur d'activité.",
          "Le paramétrage SPRO est enregistré dans un ordre de transport customizing.",
        ],
      })
      .exercise({
        kind: "simulation",
        title: "Atelier de cadrage : challenger une structure de vente trop complexe",
        level: "intermediaire",
        min: 35,
        objective: "Proposer une structure SD simple et défendre ce choix face au client.",
        context: `## La situation

Vous animez l'atelier structure chez **Maghreb Électro Maroc**. Le directeur commercial arrive avec sa demande :

> « Je veux 4 organisations commerciales, une par région : Nord, Centre, Sud, Export. Et 6 canaux : grossistes, installateurs, grande distribution, e-commerce, administrations, export. Et un secteur d'activité par gamme, on en a 12. Comme ça j'aurai toutes mes statistiques. »

Faits : une seule entité juridique vend. Les prix sont identiques dans les trois régions du Maroc. Les prix diffèrent entre grossistes et grande distribution. Les 12 gammes n'ont pas de différence de processus. L'export a ses propres conditions de vente et incoterms.`,
        steps: [
          "Calculez le nombre de domaines commerciaux que la demande du client produirait.",
          "Expliquez en deux phrases le coût de cette complexité pour les données de base.",
          "Proposez une structure cible plus simple.",
          "Indiquez par quels autres objets SAP le client obtiendra ses statistiques par région et par gamme.",
          "Rédigez la phrase que vous diriez au directeur pour faire accepter votre proposition.",
        ],
        deliverable: "La structure cible (organisations, canaux, secteurs) et un argumentaire de 6 à 8 lignes.",
        solution: `## Le calcul

4 organisations × 6 canaux × 12 secteurs = **288 domaines commerciaux**. Chaque client devrait être étendu sur tous ceux où il achète, chaque prix maintenu autant de fois, chaque article étendu sur 24 couples organisation et canal.

## Structure cible

| Objet | Proposition | Raison |
|---|---|---|
| Organisation commerciale | 1 pour le Maroc (ou 2 avec Export si la responsabilité est séparée) | Une seule entité juridique, prix identiques par région |
| Canaux de distribution | 3 : Professionnels (grossistes et installateurs), Grande distribution, Export | Les prix et conditions diffèrent réellement entre ces trois groupes |
| Secteur d'activité | 1 secteur commun (00) | Aucune différence de processus entre gammes |

Résultat : 3 domaines commerciaux au lieu de 288.

## Où trouver les statistiques demandées

- **Par région** : agence commerciale (Sales Office) ou groupe de clients, ou simplement la région de l'adresse du client.
- **Par gamme** : hiérarchie de produits ou groupe de marchandises dans la fiche article.
- **E-commerce, administrations** : groupe de clients ou type de commande.

## La phrase

« Vous aurez exactement les mêmes statistiques, par région et par gamme, mais avec 3 combinaisons à maintenir au lieu de 288. Vos équipes créeront un client en 5 minutes, pas en une heure. »

> La structure sert aux **processus**, aux **prix** et aux **obligations légales**. Les **statistiques** s'obtiennent avec des attributs dans les données de base. C'est l'un des arbitrages les plus fréquents d'un atelier SD.`,
        tips: ["Montrez toujours le calcul du nombre de combinaisons : c'est l'argument qui convainc le plus vite."],
      })
      .quiz({
        title: "Quiz : structure ventes et SPRO",
        level: "debutant",
        min: 10,
        objective: "Valider la structure SD et le fonctionnement de base de SPRO.",
        questions: [
          {
            question: "De quoi est composé un domaine commercial ?",
            options: ["Société, division, magasin", "Organisation commerciale, canal de distribution, secteur d'activité", "Organisation commerciale, agence commerciale, groupe de vendeurs", "Organisation d'achats, division, poste d'expédition"],
            answer: 1,
            explanation: "Le domaine commercial combine l'organisation commerciale, le canal de distribution et le secteur d'activité. L'agence et le groupe de vendeurs sont une organisation interne facultative. Les autres propositions mélangent des objets MM et logistiques.",
            concept: "Domaine commercial",
          },
          {
            question: "Un client existe dans le domaine 1710/10/00. Un vendeur veut saisir une commande dans 1710/20/00 et reçoit une erreur. Pourquoi ?",
            options: ["Le client est bloqué pour crédit", "Le client n'a pas de données de vente pour ce domaine commercial", "Le poste d'expédition n'existe pas", "L'article n'a pas de prix"],
            answer: 1,
            explanation: "Les données de vente du client sont gérées par domaine commercial. Il faut étendre le client au domaine 1710/20/00. Un blocage crédit, un poste d'expédition manquant ou un prix manquant donneraient d'autres messages, plus tard dans la saisie.",
            concept: "Données dépendantes du domaine commercial",
          },
          {
            question: "Dans les écrans SAP en anglais, que désigne « Division » ?",
            options: ["Le site physique (usine, entrepôt)", "Le secteur d'activité (famille de produits)", "La société", "Le magasin"],
            answer: 1,
            explanation: "En anglais, Division est le secteur d'activité SD. Le site physique s'appelle Plant, que le français traduit par « division ». Cette inversion est une source d'erreur fréquente.",
            concept: "Vocabulaire Plant et Division",
          },
          {
            question: "Que demande SAP lors de la première sauvegarde d'un paramétrage dans SPRO ?",
            options: ["Un mot de passe administrateur", "Un ordre de transport customizing", "Un numéro de ticket", "Une clé développeur"],
            answer: 1,
            explanation: "Le paramétrage est enregistré dans un ordre de transport de type customizing, qui permettra de le transporter vers les systèmes de test et de production. La clé développeur concerne le code ABAP, pas le paramétrage.",
            concept: "Ordre de transport customizing",
          },
        ],
      })
      .done(),
  ],
  useCases: [
    {
      id: "m2-uc1",
      moduleId: "m2",
      title: "Fusion de deux sites : une division ou deux ?",
      client: "Fabricant d'emballages, 2 usines distantes de 3 km",
      situation: "Le client veut une seule division pour ses deux usines « parce que c'est la même équipe ». Les deux sites ont pourtant des stocks séparés et des coûts de production différents.",
      challenge: "Choisir entre une division avec deux magasins et deux divisions, en sachant que le choix est quasi irréversible.",
      approach: [
        "Lister les besoins : valorisation séparée ? planification MRP séparée ? transferts fréquents ?",
        "Rappeler que la valorisation et le MRP se font au niveau division, pas au niveau magasin.",
        "Constater que les coûts de production diffèrent : il faut une valorisation par site.",
        "Recommander deux divisions, avec des transferts simples en une étape entre elles.",
      ],
      outcome: "Deux divisions ont été créées. Le contrôle de gestion a obtenu un coût par site et le MRP planifie chaque usine séparément.",
      lesson: "La question clé pour la division : faut-il un stock valorisé ou planifié séparément ? Si oui, il faut une division, pas un magasin.",
    },
  ],
  glossary: [
    { term: "Société (Company Code)", definition: "Entité juridique indépendante pour laquelle on établit un bilan et un compte de résultat.", moduleId: "m2" },
    { term: "Division (Plant)", definition: "Site physique de l'entreprise : usine, entrepôt ou agence. Niveau de la planification et de la valorisation.", moduleId: "m2" },
    { term: "Magasin (Storage Location)", definition: "Lieu de stockage à l'intérieur d'une division.", moduleId: "m2" },
    { term: "Organisation d'achats", definition: "Unité qui négocie les conditions d'achat avec les fournisseurs pour une ou plusieurs divisions.", moduleId: "m2" },
    { term: "Groupe d'acheteurs", definition: "Acheteur ou équipe d'acheteurs responsable d'une activité d'achat. Clé libre, sans rattachement.", moduleId: "m2" },
    { term: "Organisation commerciale", definition: "Unité responsable de la vente de produits, rattachée à une seule société.", moduleId: "m2" },
    { term: "Canal de distribution", definition: "Voie par laquelle les produits atteignent le client : vente directe, grossistes, export.", moduleId: "m2" },
    { term: "Secteur d'activité (Division en anglais)", definition: "Regroupement de produits ou de services dans SD.", moduleId: "m2" },
    { term: "Domaine commercial (Sales Area)", definition: "Combinaison d'une organisation commerciale, d'un canal de distribution et d'un secteur d'activité.", moduleId: "m2" },
    { term: "Poste d'expédition (Shipping Point)", definition: "Lieu d'où partent les livraisons ; chaque livraison est traitée par un seul poste d'expédition.", moduleId: "m2" },
    { term: "IMG", definition: "Implementation Guide : l'arbre de paramétrage ouvert par la transaction SPRO.", moduleId: "m2" },
    { term: "Paramétrage (customizing)", definition: "Réglage du système standard dans SPRO pour l'adapter aux processus du client, sans programmation.", moduleId: "m2" },
  ],
  faq: [
    { q: "Peut-on modifier la structure organisationnelle après le démarrage ?", a: "On peut ajouter des objets (une nouvelle division, un nouveau canal). En revanche, supprimer ou réaffecter un objet déjà utilisé par des documents est très difficile, voire impossible. C'est pourquoi la structure se valide tôt et avec soin.", moduleId: "m2" },
    { q: "Quelle est la différence entre une division et un magasin ?", a: "La division est le niveau de la planification (MRP) et de la valorisation. Le magasin est une simple subdivision physique du stock de la division. Deux bâtiments d'un même site sont deux magasins ; deux sites aux coûts différents sont deux divisions.", moduleId: "m2" },
    { q: "Faut-il toujours un secteur d'activité ?", a: "Le champ est obligatoire, mais beaucoup de projets utilisent un seul secteur commun (00). On utilise aussi les secteurs de référence pour partager les données client et les conditions entre plusieurs secteurs.", moduleId: "m2" },
  ],
};
