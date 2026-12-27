import type { ModuleContent } from "../types";
import { day } from "./h";

export const m1: ModuleContent = {
  moduleId: "m1",
  activities: [
    // ───────────── Semaine 1 · Jour 1 ─────────────
    ...day("m1", 1, 1)
      .lesson({
        title: "SAP S/4HANA, les modules et le rôle du consultant",
        level: "debutant",
        min: 25,
        objective: "Situer MM et SD dans SAP S/4HANA et comprendre ce qu'un consultant fonctionnel fait concrètement.",
        content: `## SAP en une phrase

SAP est un **ERP** (progiciel de gestion intégré) : un seul système, une seule base de données, pour gérer les achats, les stocks, les ventes, la production et la comptabilité d'une entreprise. Sa force est l'**intégration** : une réception de marchandises met à jour le stock et la comptabilité au même instant.

**SAP S/4HANA** est la génération actuelle. Elle remplace SAP ECC, tourne uniquement sur la base de données en mémoire **HANA** et propose une interface web moderne, **Fiori**.

## Les modules à connaître

| Module | Nom | Ce qu'il gère |
|---|---|---|
| MM | Materials Management | Achats, stocks, contrôle des factures fournisseurs |
| SD | Sales and Distribution | Ventes, expédition, facturation clients |
| FI | Financial Accounting | Comptabilité générale, fournisseurs, clients |
| CO | Controlling | Contrôle de gestion, centres de coûts |
| PP | Production Planning | Planification et ordres de fabrication |
| WM / EWM | Warehouse Management | Gestion fine de l'entrepôt |

MM et SD sont les deux modules **logistiques** les plus demandés. Chacun porte un grand processus :

- **Procure-to-Pay (P2P)** côté MM : demande d'achat, commande, réception, facture, paiement.
- **Order-to-Cash (O2C)** côté SD : commande client, livraison, facture, encaissement.

## Que fait un consultant fonctionnel ?

Le consultant fonctionnel est le traducteur entre le métier et le système :

1. Il **écoute** le besoin du client en atelier (comment achetez-vous ? comment vendez-vous ?).
2. Il **compare** ce besoin au standard SAP : c'est l'analyse **fit-to-standard**.
3. Il **paramètre** SAP dans la transaction **SPRO** (on dit aussi customizing ou paramétrage), sans écrire de code.
4. Quand le standard ne suffit pas, il rédige une **spécification fonctionnelle** pour un développeur ABAP.
5. Il **teste**, **forme** les utilisateurs clés et accompagne le démarrage (go-live).

> Règle d'or de ce parcours : pour chaque étape métier, posez-vous trois questions. Que fait l'entreprise ? Quelle transaction le fait ? Quel paramétrage le contrôle ?

## Le paysage système

Un projet SAP utilise au minimum trois systèmes : **DEV** (développement et paramétrage), **QAS** (tests) et **PRD** (production). Le paramétrage se fait en DEV puis voyage par **ordre de transport** vers QAS et PRD. On ne paramètre jamais directement en production.`,
        keyPoints: [
          "SAP est un ERP intégré : un mouvement logistique génère aussitôt l'écriture comptable.",
          "MM porte le cycle Procure-to-Pay, SD porte le cycle Order-to-Cash.",
          "Le consultant fonctionnel paramètre dans SPRO, il ne code pas.",
          "Fit-to-standard : on part du standard SAP et on liste les écarts.",
          "Le paramétrage voyage de DEV vers QAS puis PRD par ordre de transport.",
        ],
      })
      .exercise({
        title: "Relier des situations métier aux modules SAP",
        level: "debutant",
        min: 25,
        objective: "Identifier le module et le grand processus concernés par une situation d'entreprise.",
        context: `## Le client

**Atlas Distribution** est un grossiste en matériel électrique basé à Casablanca. Le directeur vous décrit sa journée :

> « Le matin, le magasinier me dit qu'il manque des disjoncteurs. L'acheteur passe une commande au fournisseur. Trois jours après, le camion arrive et on range la marchandise. La facture du fournisseur arrive la semaine suivante. Entre-temps, un client a commandé 200 disjoncteurs : on prépare le colis, on l'expédie, on lui envoie la facture, et il paie à 30 jours. »`,
        steps: [
          "Découpez le récit en étapes, une par ligne.",
          "Pour chaque étape, indiquez le module SAP concerné (MM, SD ou FI).",
          "Classez chaque étape dans le cycle P2P ou O2C.",
          "Repérez les étapes qui créent une écriture comptable.",
          "Dites en une phrase pourquoi l'intégration entre MM et SD est utile à ce client.",
        ],
        deliverable: "Un tableau à 4 colonnes : étape, module, cycle, écriture comptable (oui ou non).",
        solution: `## Corrigé

| Étape | Module | Cycle | Écriture comptable |
|---|---|---|---|
| Constat du manque de stock | MM (stocks, MRP) | P2P | Non |
| Commande au fournisseur | MM (achats) | P2P | Non |
| Réception et rangement | MM (gestion des stocks) | P2P | Oui : stock au débit, compte d'attente GR/IR au crédit |
| Facture du fournisseur | MM (contrôle factures) puis FI | P2P | Oui : GR/IR au débit, fournisseur au crédit |
| Commande du client | SD (ventes) | O2C | Non |
| Préparation et expédition | SD (expédition) | O2C | Oui à la sortie de marchandises : coût des ventes au débit, stock au crédit |
| Facture au client | SD (facturation) puis FI | O2C | Oui : client au débit, chiffre d'affaires au crédit |
| Paiement du client | FI | O2C | Oui |

## Pourquoi l'intégration compte

Le stock est partagé : dès que la réception est saisie dans MM, les 200 disjoncteurs deviennent disponibles pour la commande client dans SD. Le vendeur voit la vraie disponibilité sans appeler le magasin.

> Remarquez qu'une commande d'achat ou une commande client ne crée **aucune** écriture comptable. Ce sont des engagements. La comptabilité bouge quand la marchandise ou la facture bouge.`,
        tips: ["Retenez cette logique : les documents de commande n'ont pas d'impact comptable, les mouvements de marchandises et les factures en ont."],
      })
      .quiz({
        title: "Quiz : SAP et le métier de consultant",
        level: "debutant",
        min: 10,
        objective: "Valider le vocabulaire de base : ERP, modules, cycles, paysage système.",
        questions: [
          {
            question: "Quel cycle métier est porté par le module MM ?",
            options: ["Order-to-Cash", "Procure-to-Pay", "Record-to-Report", "Hire-to-Retire"],
            answer: 1,
            explanation: "MM porte le Procure-to-Pay : de la demande d'achat au paiement du fournisseur. Order-to-Cash est le cycle de vente, porté par SD. Record-to-Report relève de la comptabilité (FI) et Hire-to-Retire des ressources humaines.",
            concept: "Cycles P2P et O2C",
          },
          {
            question: "Dans quelle transaction le consultant fonctionnel réalise-t-il le paramétrage ?",
            options: ["SE38", "SU01", "SPRO", "SM37"],
            answer: 2,
            explanation: "SPRO ouvre le guide de paramétrage (IMG). SE38 sert à éditer des programmes ABAP (travail du développeur), SU01 à gérer les utilisateurs (équipe sécurité), SM37 à suivre les jobs en arrière-plan.",
            concept: "SPRO et paramétrage",
          },
          {
            question: "Quel événement crée une écriture comptable ?",
            options: ["La création d'une commande d'achat", "La création d'une commande client", "L'entrée de marchandises sur commande", "La création d'une demande d'achat"],
            answer: 2,
            explanation: "L'entrée de marchandises augmente la valeur du stock et crédite le compte d'attente GR/IR. Les demandes d'achat, commandes d'achat et commandes client sont des engagements sans écriture comptable.",
            concept: "Impact comptable des documents logistiques",
          },
          {
            question: "Dans quel système réalise-t-on le paramétrage d'un projet ?",
            options: ["En production, pour gagner du temps", "En développement, puis transport vers les autres systèmes", "En qualité, puis copie vers le développement", "Dans chaque système séparément"],
            answer: 1,
            explanation: "Le paramétrage se fait en DEV et voyage par ordre de transport vers QAS (tests) puis PRD (production). Paramétrer directement en production est interdit par principe, et refaire le paramétrage dans chaque système créerait des écarts.",
            concept: "Paysage DEV / QAS / PRD",
          },
        ],
      })
      .done(),

    // ───────────── Semaine 1 · Jour 2 ─────────────
    ...day("m1", 1, 2)
      .lesson({
        title: "Se déplacer dans SAP GUI",
        level: "debutant",
        min: 25,
        objective: "Utiliser la zone de commande, les codes de transaction, l'aide F1 et F4 et les paramètres utilisateur.",
        content: `## L'écran SAP Easy Access

Après la connexion (mandant, utilisateur, mot de passe, langue), vous arrivez sur le menu **SAP Easy Access**. On peut dérouler l'arborescence, mais un consultant utilise presque toujours les **codes de transaction** (t-codes) saisis dans la **zone de commande**, en haut à gauche.

## Les commandes à connaître par cœur

| Saisie | Effet |
|---|---|
| ME21N | Ouvre la transaction depuis le menu principal |
| /nME21N | Quitte la transaction en cours et ouvre ME21N |
| /oME21N | Ouvre ME21N dans une nouvelle fenêtre (mode) |
| /n | Revient au menu principal sans sauvegarder |
| /nex | Ferme toutes les fenêtres et déconnecte |
| /i | Ferme la fenêtre courante |

## La logique des codes de transaction

Beaucoup de t-codes suivent un schéma : le dernier chiffre indique l'action.

- **1 = créer**, **2 = modifier**, **3 = afficher**. Exemple : MM01, MM02, MM03 pour l'article ; VA01, VA02, VA03 pour la commande client.
- Les codes MM d'achats commencent par **ME** (ME21N commande, ME51N demande d'achat).
- Les codes SD commencent par **V** (VA ventes, VL livraisons, VF factures, VK conditions).
- Le **N** final désigne la version « nouvelle » de l'écran (Enjoy).

## Les touches utiles

- **F1** sur un champ : aide sur le champ. Le bouton **Informations techniques** donne la **table** et le **nom de zone** : c'est l'outil numéro un du consultant pour savoir où une donnée est stockée.
- **F4** : aide à la recherche (liste des valeurs possibles).
- **F3** retour, **F8** exécuter, **Entrée** valider, **Ctrl+S** sauvegarder.

## Vos paramètres personnels

- **SU3** : format de date et de décimales, imprimante, et surtout les **Parameter ID** qui préremplissent vos écrans (BUK société, WRK division, EKO organisation d'achats, VKO organisation commerciale).
- **Favoris** : clic droit sur Favoris, « Insérer transaction ».
- Menu **Autres, Options, Afficher les noms techniques** : affiche le t-code à côté de chaque ligne du menu.

## Regarder les données

**SE16N** affiche le contenu d'une table. Par exemple, T001 liste les sociétés, T001W les divisions. C'est une transaction de lecture : idéale pour vérifier ce que le système a réellement enregistré.`,
        keyPoints: [
          "/n change de transaction, /o ouvre une nouvelle fenêtre, /nex déconnecte.",
          "Fin de code 1, 2, 3 : créer, modifier, afficher.",
          "F1 puis Informations techniques donne la table et la zone d'un champ.",
          "SU3 préremplit vos écrans avec les Parameter ID (BUK, WRK, EKO, VKO).",
          "SE16N affiche le contenu des tables.",
        ],
      })
      .exercise({
        title: "Préparer son poste de travail SAP",
        level: "debutant",
        min: 30,
        objective: "Configurer ses paramètres utilisateur, ses favoris et lire une table.",
        context: `Vous venez de recevoir votre accès au système d'entraînement (société **1710**, division **1710** dans l'appliance S/4HANA standard ; adaptez si votre système est différent).

Si vous n'avez pas encore de système, faites l'exercice sur papier : écrivez ce que vous saisiriez, puis comparez au corrigé.`,
        steps: [
          "Ouvrez SU3, onglet Valeurs par défaut : réglez le format de date JJ.MM.AAAA et la notation décimale 1.234.567,89.",
          "Dans SU3, onglet Paramètres, ajoutez BUK = 1710, WRK = 1710, EKO = 1710, VKO = 1710.",
          "Activez l'affichage des noms techniques dans le menu.",
          "Créez un dossier de favoris « MM » avec ME51N, ME21N, MIGO, MIRO, MMBE, et un dossier « SD » avec VA01, VL01N, VF01, VA05.",
          "Ouvrez MM03 dans une nouvelle fenêtre sans quitter votre écran courant.",
          "Dans MM03, placez-vous sur le champ Article, appuyez sur F1 puis Informations techniques : notez la table et la zone.",
          "Ouvrez SE16N, table T001W, et notez le nom de la division 1710.",
        ],
        deliverable: "Une capture ou une note listant vos Parameter ID, vos deux dossiers de favoris, la table et la zone du champ Article.",
        solution: `## Corrigé

- Nouvelle fenêtre : saisir **/oMM03** dans la zone de commande.
- Champ Article dans MM03 : structure **RMMG1**, zone **MATNR**. La donnée est stockée dans la table **MARA** (données générales de l'article), zone MATNR. L'écran affiche parfois une structure et non la table : c'est normal, retenez surtout le nom de zone MATNR, identique dans toutes les tables article.
- SE16N sur **T001W** : la ligne WERKS = 1710 donne le nom et l'adresse de la division.

## Pourquoi c'est important

Avec les Parameter ID, ME21N s'ouvre avec la société et l'organisation d'achats déjà remplies. Sur une journée d'atelier, cela évite des dizaines de saisies et d'erreurs.

> Réflexe de consultant : quand un utilisateur dit « ce champ est faux », faites F1, Informations techniques, puis SE16N sur la table. Vous saurez en une minute ce qui est réellement enregistré.`,
      })
      .quiz({
        title: "Quiz : navigation SAP GUI",
        level: "debutant",
        min: 10,
        objective: "Valider les commandes de navigation et les outils d'aide.",
        questions: [
          {
            question: "Vous êtes dans VA01 et voulez ouvrir MMBE dans une nouvelle fenêtre sans perdre votre saisie. Que tapez-vous ?",
            options: ["/nMMBE", "/oMMBE", "MMBE", "/iMMBE"],
            answer: 1,
            explanation: "/o ouvre la transaction dans un nouveau mode et conserve l'écran courant. /n quitterait VA01 sans sauvegarder. MMBE seul ne fonctionne que depuis le menu principal. /i ferme la fenêtre courante.",
            concept: "Zone de commande (/n, /o, /nex)",
          },
          {
            question: "Que fait la transaction VA03 ?",
            options: ["Elle crée une commande client", "Elle modifie une commande client", "Elle affiche une commande client", "Elle supprime une commande client"],
            answer: 2,
            explanation: "Par convention, 01 crée, 02 modifie, 03 affiche. VA03 affiche donc une commande client sans risque de modification. Il n'existe pas de transaction de suppression : on rejette les postes ou on supprime depuis VA02.",
            concept: "Convention des codes de transaction",
          },
          {
            question: "Comment trouver la table où est stocké un champ affiché à l'écran ?",
            options: ["F4 sur le champ", "F1 puis Informations techniques", "Transaction SU3", "Commande /nex"],
            answer: 1,
            explanation: "F1 ouvre l'aide du champ, et le bouton Informations techniques affiche la table et le nom de zone. F4 donne la liste des valeurs possibles, SU3 gère les paramètres utilisateur, /nex déconnecte.",
            concept: "Aide F1 et informations techniques",
          },
          {
            question: "À quoi sert le Parameter ID WRK dans SU3 ?",
            options: ["À définir l'imprimante par défaut", "À préremplir la division dans les écrans", "À définir la langue de connexion", "À limiter les autorisations sur une division"],
            answer: 1,
            explanation: "WRK préremplit le champ Division (Werk en allemand). Il ne donne ni ne retire d'autorisation : celles-ci viennent des rôles. L'imprimante et la langue se règlent ailleurs dans SU3.",
            concept: "Paramètres utilisateur SU3",
          },
        ],
      })
      .done(),

    // ───────────── Semaine 1 · Jour 3 ─────────────
    ...day("m1", 1, 3)
      .lesson({
        title: "Fiori Launchpad et ce que S/4HANA a changé",
        level: "debutant",
        min: 25,
        objective: "Utiliser le Fiori Launchpad et citer les grandes simplifications de S/4HANA pour MM et SD.",
        content: `## Le Fiori Launchpad

Fiori est l'interface web de S/4HANA. On y accède par un navigateur. L'écran d'accueil, le **Launchpad**, présente des **tuiles** (apps) regroupées selon votre **rôle métier** (acheteur, gestionnaire des ventes, magasinier).

Trois types d'apps :

- **Transactionnelles** : créer ou modifier un document (Gérer les commandes d'achat, Gérer les commandes client).
- **Analytiques** : indicateurs et graphiques en temps réel (Suivi des commandes d'achat).
- **Fiches d'information** : vue à 360 degrés d'un objet (un fournisseur, un article).

La **barre de recherche** en haut cherche dans tous les objets : tapez un numéro de commande ou un nom de client. Beaucoup de transactions GUI classiques sont aussi accessibles dans Fiori sous forme d'écran web.

La **Fiori Apps Reference Library** (site public de SAP) liste toutes les apps, avec le rôle métier et le t-code équivalent. C'est la référence pour répondre à « quelle app remplace telle transaction ? ».

## GUI ou Fiori ?

| Public | Outil habituel |
|---|---|
| Utilisateur final | Fiori |
| Consultant qui paramètre | SAP GUI (SPRO) |
| Consultant qui teste un flux | Les deux |

En S/4HANA Cloud Public Edition, il n'y a pas de SPRO : le paramétrage se fait dans des écrans dédiés (SSCUI). Dans les autres éditions (on-premise, Private Cloud), SPRO reste l'outil central. Ce parcours suit la logique SPRO.

## Ce que S/4HANA a changé pour MM et SD

| Avant (ECC) | S/4HANA |
|---|---|
| Fiches fournisseur (XK01) et client (XD01) séparées | **Business Partner** unique, transaction **BP**, obligatoire |
| Tables de stock MKPF, MSEG et tables de cumul | Une table de documents article : **MATDOC** |
| Tables comptables multiples | Journal universel **ACDOCA** |
| Numéro d'article sur 18 caractères | Jusqu'à 40 caractères |
| MRP de nuit | **MRP Live**, calcul en mémoire |
| Gestion du crédit SD (FD32) | **FSCM Credit Management** (UKM_BP) |
| Remises de fin d'année SD | **Gestion des contrats de règlement** (Settlement Management) |
| Sortie d'impression NAST | Gestion des sorties basée sur **BRF+** (les deux coexistent) |

> En entretien, la question « quelles différences entre ECC et S/4HANA dans votre module ? » est quasi systématique. Citez Business Partner, MATDOC, ACDOCA et Fiori.`,
        keyPoints: [
          "Fiori Launchpad : des tuiles par rôle métier, trois types d'apps.",
          "Les utilisateurs travaillent dans Fiori, le consultant paramètre dans SPRO via SAP GUI.",
          "Business Partner (BP) remplace les fiches fournisseur et client séparées.",
          "MATDOC pour les documents article, ACDOCA pour la comptabilité.",
          "La Fiori Apps Reference Library fait le lien entre apps et t-codes.",
        ],
      })
      .exercise({
        kind: "simulation",
        title: "Expliquer S/4HANA à un directeur logistique",
        level: "debutant",
        min: 25,
        objective: "Présenter en langage simple les bénéfices de S/4HANA et de Fiori à un décideur non technique.",
        context: `## La situation

Vous êtes consultant junior sur un projet de migration ECC vers S/4HANA chez **Atlas Distribution**. Le directeur logistique, M. Benali, utilise SAP ECC depuis 12 ans. Il vous arrête dans le couloir :

> « On me dit qu'il faut tout changer. Mes équipes connaissent leurs transactions. Qu'est-ce que j'y gagne, concrètement ? Et est-ce que mes magasiniers devront tout réapprendre ? »

Vous avez 3 minutes.`,
        steps: [
          "Rédigez une réponse orale de 8 à 10 phrases, sans jargon technique.",
          "Citez deux bénéfices concrets pour la logistique (pas pour l'informatique).",
          "Répondez honnêtement à la question sur la formation des magasiniers.",
          "Expliquez le Business Partner en une phrase compréhensible.",
          "Terminez par une proposition d'action (par exemple une démonstration).",
        ],
        deliverable: "Un texte de 8 à 10 phrases que vous pouvez dire à voix haute en moins de 3 minutes.",
        solution: `## Exemple de réponse

« Monsieur Benali, le cœur de vos processus ne change pas : on commande, on réceptionne, on expédie, on facture, comme aujourd'hui. Ce qui change, c'est la vitesse et la lisibilité. Premier gain : le stock et les besoins sont calculés en temps réel, donc votre planificateur voit les ruptures à venir dans la journée, plus le lendemain matin. Deuxième gain : vos équipes auront des écrans web simples, par rôle, avec des indicateurs directement sur la page d'accueil, par exemple les livraisons en retard. Pour vos magasiniers, il y aura une formation, mais courte : les écrans Fiori sont plus simples que les transactions actuelles, et les transactions qu'ils connaissent restent disponibles pendant la transition pour la plupart. Côté données, un fournisseur qui est aussi client n'aura plus qu'une seule fiche, ce qui évite les doublons d'adresses. Je ne vous cache pas que certains écrans disparaissent, et nous en ferons la liste ensemble. Je vous propose une démonstration de 30 minutes avec deux de vos chefs d'équipe la semaine prochaine, sur vos propres articles. »

## Ce qui rend la réponse bonne

- Elle part du métier (ruptures, livraisons en retard) et non de la technique (HANA, ACDOCA).
- Elle est honnête sur l'effort de formation.
- Elle se termine par une action concrète.

> Un consultant ne dit jamais « c'est comme ça dans S/4HANA ». Il dit ce que le client y gagne et ce que cela lui coûte.`,
        tips: ["Entraînez-vous à voix haute et chronométrez-vous. Savoir expliquer simplement est la compétence la plus visible d'un consultant."],
      })
      .quiz({
        title: "Quiz : Fiori et S/4HANA",
        level: "debutant",
        min: 10,
        objective: "Valider les notions Fiori et les simplifications S/4HANA.",
        questions: [
          {
            question: "Dans S/4HANA, avec quelle transaction crée-t-on un fournisseur ?",
            options: ["XK01", "MK01", "BP", "FK01"],
            answer: 2,
            explanation: "Le Business Partner est obligatoire dans S/4HANA : on crée le fournisseur dans BP avec les rôles appropriés. XK01, MK01 et FK01 sont les transactions ECC ; dans S/4HANA elles redirigent vers BP.",
            concept: "Business Partner dans S/4HANA",
          },
          {
            question: "Quelle table contient les documents article dans S/4HANA ?",
            options: ["MSEG uniquement", "MATDOC", "ACDOCA", "EKPO"],
            answer: 1,
            explanation: "MATDOC regroupe les données des documents article. MSEG existe encore comme vue de compatibilité mais n'est plus la table physique. ACDOCA est le journal comptable universel et EKPO contient les postes de commande d'achat.",
            concept: "Tables S/4HANA (MATDOC, ACDOCA)",
          },
          {
            question: "Qu'est-ce qui détermine les tuiles visibles dans le Launchpad d'un utilisateur ?",
            options: ["Sa division", "Ses rôles métier", "Ses Parameter ID", "Sa langue de connexion"],
            answer: 1,
            explanation: "Les tuiles sont rattachées à des catalogues eux-mêmes affectés à des rôles métier. La division, les Parameter ID et la langue n'ont pas d'effet sur la liste des apps disponibles.",
            concept: "Fiori Launchpad et rôles",
          },
          {
            question: "Où trouve-t-on la liste officielle des apps Fiori et de leurs t-codes équivalents ?",
            options: ["Dans SPRO", "Dans la Fiori Apps Reference Library", "Dans SE16N", "Dans SU3"],
            answer: 1,
            explanation: "La Fiori Apps Reference Library est le site public de SAP qui recense les apps, leurs rôles et leurs prérequis. SPRO sert au paramétrage, SE16N à lire des tables, SU3 aux paramètres personnels.",
            concept: "Fiori Apps Reference Library",
          },
        ],
      })
      .done(),
  ],
  useCases: [
    {
      id: "m1-uc1",
      moduleId: "m1",
      title: "Premier jour de mission : prendre ses marques dans le système du client",
      client: "Distributeur de pièces automobiles, 800 salariés",
      situation: "Un consultant junior rejoint une équipe de support. On lui donne un accès et une liste de tickets. Il ne connaît ni la structure du client ni ses spécifiques.",
      challenge: "Être utile en quelques jours sans poser cent questions à une équipe déjà chargée.",
      approach: [
        "Lire dans SE16N les tables de structure (T001, T001W, T024E, TVKO) pour dessiner l'organisation du client.",
        "Régler ses Parameter ID sur la société et la division les plus utilisées.",
        "Rejouer un flux P2P et un flux O2C en système de test avec des données existantes.",
        "Noter chaque transaction spécifique (commençant par Z ou Y) rencontrée et demander sa documentation.",
      ],
      outcome: "En une semaine, le consultant traite seul les tickets simples et sait décrire la structure du client.",
      lesson: "Avant de résoudre un incident, comprenez la structure et rejouez le flux standard. Le système est la meilleure documentation.",
    },
  ],
  glossary: [
    { term: "ERP", definition: "Progiciel de gestion intégré : un seul système pour les achats, stocks, ventes, production et finances.", moduleId: "m1" },
    { term: "S/4HANA", definition: "Génération actuelle de l'ERP SAP, sur base HANA, avec l'interface Fiori.", moduleId: "m1" },
    { term: "Code de transaction (t-code)", definition: "Raccourci qui ouvre un écran SAP, par exemple ME21N pour créer une commande d'achat.", moduleId: "m1" },
    { term: "Fiori Launchpad", definition: "Page d'accueil web de S/4HANA, composée de tuiles attribuées selon le rôle métier.", moduleId: "m1" },
    { term: "Mandant (client)", definition: "Niveau le plus haut dans SAP : une unité indépendante avec ses propres données, identifiée par 3 chiffres.", moduleId: "m1" },
    { term: "Fit-to-standard", definition: "Atelier où l'on compare le besoin du client au processus standard SAP pour lister les écarts.", moduleId: "m1" },
    { term: "Écart (gap)", definition: "Besoin que le standard SAP ne couvre pas et qui demande un contournement ou un développement.", moduleId: "m1" },
    { term: "Parameter ID", definition: "Valeur par défaut d'un champ, enregistrée dans SU3, qui préremplit les écrans de l'utilisateur.", moduleId: "m1" },
    { term: "SE16N", definition: "Transaction d'affichage du contenu d'une table.", moduleId: "m1" },
    { term: "MATDOC", definition: "Table S/4HANA des documents article (mouvements de stock).", moduleId: "m1" },
    { term: "ACDOCA", definition: "Journal universel de S/4HANA : table unique des écritures comptables et analytiques.", moduleId: "m1" },
  ],
  faq: [
    { q: "Faut-il savoir programmer pour devenir consultant MM ou SD ?", a: "Non. Le consultant fonctionnel paramètre dans SPRO et rédige des spécifications. Savoir lire une table dans SE16N et comprendre ce qu'un développeur ABAP peut faire suffit largement pour débuter.", moduleId: "m1" },
    { q: "Faut-il apprendre ECC ou directement S/4HANA ?", a: "Directement S/4HANA. Les processus MM et SD sont très proches, et vous apprendrez les différences (Business Partner, MATDOC, Fiori) en chemin. Beaucoup de clients sont encore en ECC, mais tous les nouveaux projets sont en S/4HANA.", moduleId: "m1" },
    { q: "Comment obtenir un système pour pratiquer ?", a: "Trois voies : l'essai gratuit S/4HANA Cloud (Fiori seulement, sans SPRO), la SAP Cloud Appliance Library qui déploie un S/4HANA complet chez un hébergeur cloud facturé à l'heure, ou un abonnement SAP Learning avec accès à un système d'entraînement. Vérifiez les tarifs actuels avant de vous engager.", moduleId: "m1" },
    { q: "Dois-je apprendre les termes en anglais ou en français ?", a: "Les deux. Les écrans existent en français, mais les équipes projet et la documentation utilisent l'anglais (Purchase Order, Goods Receipt, Pricing Procedure). Ce parcours donne le terme français et l'équivalent anglais quand il est courant.", moduleId: "m1" },
  ],
};
