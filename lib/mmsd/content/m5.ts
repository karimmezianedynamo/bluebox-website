import type { ModuleContent } from "../types";
import { day } from "./h";

export const m5: ModuleContent = {
  moduleId: "m5",
  activities: [
    // ───────────── Semaine 3 · Jour 3 ─────────────
    ...day("m5", 3, 3)
      .lesson({
        title: "Mouvements de stock et transaction MIGO",
        level: "debutant",
        min: 30,
        objective: "Saisir une entrée de marchandises et lire les documents créés.",
        content: `## Les quatre familles de mouvements

| Famille | Sens | Exemple |
|---|---|---|
| Entrée de marchandises (EM, Goods Receipt) | Le stock augmente | Réception d'une commande d'achat |
| Sortie de marchandises (SM, Goods Issue) | Le stock diminue | Consommation par un centre de coûts, livraison à un client |
| Transfert physique (Stock Transfer) | Le stock change de lieu | D'un magasin à un autre, d'une division à une autre |
| Transfert d'écriture (Transfer Posting) | Le stock change de statut ou d'identité | Du contrôle qualité vers l'utilisation libre |

## Le code mouvement

Chaque mouvement porte un **code mouvement** à 3 chiffres (Movement Type). Il décide de tout : quelles zones sont saisies, quelles quantités sont mises à jour, quels comptes sont mouvementés.

| Code | Signification |
|---|---|
| 101 | Entrée de marchandises sur commande d'achat ou ordre |
| 102 | Annulation de 101 |
| 122 | Retour au fournisseur |
| 201 | Sortie pour centre de coûts |
| 261 | Sortie pour ordre de fabrication |
| 301 | Transfert division à division en une étape |
| 311 | Transfert magasin à magasin en une étape |
| 321 | Du contrôle qualité vers utilisation libre |
| 343 | Du stock bloqué vers utilisation libre |
| 501 | Entrée sans commande |
| 551 | Mise au rebut |
| 561 | Reprise de stock initial |
| 601 | Sortie de marchandises pour livraison client |
| 701, 702 | Écarts d'inventaire, en plus et en moins |

Règle utile : le code **suivant** annule souvent le précédent (102 annule 101, 202 annule 201, 602 annule 601).

## MIGO, la transaction unique

**MIGO** traite tous les mouvements. On choisit en haut :

1. l'**opération** : Entrée de marchandises, Sortie de marchandises, Transfert, Annulation, Affichage ;
2. le **document de référence** : Commande, Ordre, Livraison, Autres ;
3. le **code mouvement** (à droite).

Pour une réception sur commande : A01 Entrée de marchandises, R01 Commande, numéro de commande, Entrée. Les postes sont proposés ; on contrôle la quantité, le magasin, on coche **Poste OK**, puis **Contrôler** et **Enregistrer**.

## Les documents créés

Une entrée de marchandises valorisée crée :

- un **document article** (Material Document) : la trace logistique, table **MATDOC** ; visible dans **MB51** ou MIGO, Affichage ;
- une **pièce comptable** (Accounting Document) : stock au débit, compte d'attente **GR/IR** au crédit ; accessible depuis le document article, bouton Documents FI.

En plus, la réception met à jour le stock (MMBE), l'**historique de la commande** et, pour un article au prix moyen pondéré, le **prix moyen** dans la fiche article.

## Annuler

On ne supprime jamais un document article. On l'**annule** par un mouvement inverse : MIGO, A03 Annulation, R02 Document article. SAP crée un nouveau document (102).

## Les listes

**MMBE** stock d'un article par division et magasin ; **MB52** stock magasin pour plusieurs articles ; **MB51** liste des documents article ; **MB5B** stock à une date. En Fiori : Stock, article individuel ; Documents article, synthèse.`,
        keyPoints: [
          "Quatre familles : entrée, sortie, transfert physique, transfert d'écriture.",
          "Le code mouvement à 3 chiffres pilote quantités, zones et comptes (101, 201, 311, 601).",
          "MIGO traite tous les mouvements : opération, référence, code mouvement.",
          "Une EM valorisée crée un document article (MATDOC) et une pièce comptable.",
          "On n'efface pas un mouvement : on l'annule par le mouvement inverse.",
        ],
      })
      .exercise({
        title: "Réceptionner une commande et suivre ses effets",
        level: "debutant",
        min: 35,
        objective: "Saisir une réception partielle, une annulation et lire les documents générés.",
        context: `Le camion d'Électro Fournitures arrive avec **300 pièces** sur les 500 commandées (commande créée en semaine 2, jour 4). Le reste suivra. Le poste « Papier A4 » imputé au centre de coûts est livré en totalité.

Après saisie, le magasinier s'aperçoit qu'il a réceptionné dans le mauvais magasin.`,
        steps: [
          "Notez le stock de l'article dans MMBE avant la réception.",
          "MIGO : A01, R01, votre numéro de commande. Saisissez 300 pour le poste 10 et la quantité totale pour le poste 20. Poste OK, Contrôler, Enregistrer.",
          "Affichez le document article (MIGO, Affichage ou MB51), puis les documents FI.",
          "Regardez MMBE après la réception, et le prix moyen pondéré dans MM03, vue Comptabilité 1.",
          "Dans ME23N, ouvrez l'onglet Historique de commande du poste 10.",
          "Annulez la réception du poste 10 : MIGO, A03, R02, numéro du document article. Puis refaites-la dans le bon magasin.",
          "Dans MB51, affichez tous les documents de votre article.",
        ],
        deliverable: "Les numéros des documents article, les écritures comptables des deux postes et la quantité restant à livrer.",
        solution: `## Les écritures

**Poste 10 (stock), 300 pièces à 45 MAD = 13 500 MAD**

| Compte | Débit | Crédit |
|---|---|---|
| Stock de marchandises (clé BSX) | 13 500 | |
| Compte d'attente GR/IR (clé WRX) | | 13 500 |

**Poste 20 (centre de coûts), 10 cartons à 180 MAD = 1 800 MAD**

| Compte | Débit | Crédit |
|---|---|---|
| Charge de fournitures, imputée au centre de coûts | 1 800 | |
| Compte d'attente GR/IR (clé WRX) | | 1 800 |

Le poste 20 ne touche aucun compte de stock : c'est une consommation directe.

## Les autres constats

- MMBE : le stock en utilisation libre a augmenté de 300.
- Historique de commande : une ligne EM de 300 ; quantité **restant à livrer : 200**. La commande reste ouverte.
- Annulation : un document avec le code mouvement **102**, et des écritures inverses.
- MB51 : trois documents pour l'article, 101, 102, 101.

> Pour solder une commande dont le reliquat ne viendra jamais, on coche **Livraison finale** dans MIGO ou dans le poste de commande. Le MRP ne compte alors plus sur ces 200 pièces.`,
        tips: ["Prenez l'habitude d'ouvrir la pièce comptable après chaque mouvement. C'est ainsi qu'on apprend l'intégration MM-FI."],
      })
      .quiz({
        title: "Quiz : mouvements et MIGO",
        level: "debutant",
        min: 10,
        objective: "Valider les codes mouvement et les documents créés.",
        questions: [
          {
            question: "Quel code mouvement correspond à une entrée de marchandises sur commande d'achat ?",
            options: ["101", "201", "311", "601"],
            answer: 0,
            explanation: "101 est l'entrée de marchandises sur commande ou ordre. 201 est une sortie pour centre de coûts, 311 un transfert entre magasins, 601 la sortie de marchandises pour livraison client.",
            concept: "Codes mouvement",
          },
          {
            question: "Quelles écritures génère une entrée de marchandises valorisée pour le stock ?",
            options: ["Débit fournisseur, crédit stock", "Débit stock, crédit compte d'attente GR/IR", "Débit GR/IR, crédit fournisseur", "Aucune écriture avant la facture"],
            answer: 1,
            explanation: "L'entrée de marchandises débite le stock et crédite le compte d'attente GR/IR. Le fournisseur n'est crédité qu'à la facture, qui débite alors le GR/IR.",
            concept: "Écritures de l'entrée de marchandises",
          },
          {
            question: "Comment corrige-t-on une entrée de marchandises saisie par erreur ?",
            options: ["On supprime le document article", "On modifie la quantité dans le document article", "On annule par un mouvement inverse (102)", "On modifie la commande"],
            answer: 2,
            explanation: "Un document article ne se supprime ni ne se modifie en quantité : on l'annule, ce qui crée un nouveau document avec le code 102. Modifier la commande ne corrige pas le stock.",
            concept: "Annulation de mouvement",
          },
          {
            question: "Quelle transaction liste les documents article ?",
            options: ["MMBE", "MB51", "ME2N", "MB52"],
            answer: 1,
            explanation: "MB51 liste les documents article. MMBE et MB52 montrent des niveaux de stock, ME2N liste les commandes d'achat.",
            concept: "Listes de gestion des stocks",
          },
        ],
      })
      .done(),

    // ───────────── Semaine 3 · Jour 4 ─────────────
    ...day("m5", 3, 4)
      .lesson({
        title: "Types de stock, stocks spéciaux, transferts et inventaire",
        level: "intermediaire",
        min: 30,
        objective: "Distinguer les types de stock, réaliser un transfert et décrire le processus d'inventaire.",
        content: `## Les trois types de stock

| Type | Anglais | Utilisable ? | Disponible pour le MRP ? |
|---|---|---|---|
| Utilisation libre | Unrestricted-use | Oui | Oui |
| Contrôle qualité | Quality inspection | Non | Oui (réglable) |
| Bloqué | Blocked | Non | Non |

Le type de stock de réception se choisit dans MIGO, ou est proposé par la fiche article (case Contrôle qualité de la vue Achats) ou par la commande. Passages : **321** du contrôle qualité vers libre, **343** du bloqué vers libre, **322** et **344** pour le sens inverse.

À ne pas confondre : le **stock bloqué EM** (code 103, puis 105) est une réception « sous réserve » qui n'est pas encore dans le stock valorisé.

## Les stocks spéciaux

Un stock spécial appartient à un tiers ou se trouve chez un tiers. Il porte un **code de stock spécial**.

| Code | Stock | Propriétaire | Lieu |
|---|---|---|---|
| K | Consignation fournisseur | Le fournisseur | Chez nous |
| O | Composants mis à disposition du sous-traitant | Nous | Chez le fournisseur |
| W | Consignation client | Nous | Chez le client |
| E | Stock sur commande client | Nous, réservé à une commande | Chez nous |
| Q | Stock de projet | Nous, réservé à un projet | Chez nous |

## Les transferts

| Cas | Méthode | Codes |
|---|---|---|
| Magasin à magasin | Une étape | 311 |
| Magasin à magasin | Deux étapes (sortie puis rangement) | 313, 315 |
| Division à division | Une étape | 301 |
| Division à division | Deux étapes, avec stock en transit | 303, 305 |
| Division à division avec planification | Commande de transfert (type UB) | 351 puis 101, ou 641 avec livraison |

Un transfert entre **magasins** d'une même division n'a pas d'impact comptable. Un transfert entre **divisions** en a un si les prix de valorisation diffèrent ou si les divisions appartiennent à des sociétés différentes.

La **commande de transfert** (Stock Transport Order, STO) est la méthode recommandée entre sites : elle permet la planification par le MRP, le suivi, les frais de transport et, avec livraison, l'intégration à l'expédition SD.

## Les réservations

Une **réservation** (**MB21**) demande à l'avance une sortie de stock pour une date et un objet (centre de coûts, ordre). Elle est vue par le MRP et prélevée ensuite dans MIGO.

## L'inventaire physique

1. **MI01** : créer le **document d'inventaire** (articles à compter). Le stock peut être bloqué pour mouvements pendant le comptage.
2. Imprimer les feuilles de comptage (**MI21**).
3. **MI04** : saisir les quantités comptées.
4. **MI20** : liste des écarts. Recompter si besoin (**MI11**).
5. **MI07** : comptabiliser les écarts. Codes **701** (gain) et **702** (perte), avec écriture comptable.

Variantes : inventaire **annuel**, **tournant** (Cycle Counting, **MICN**, avec un indicateur ABC dans la fiche article), **par échantillonnage**.

## Paramétrage gestion des stocks

| Activité | T-code |
|---|---|
| Paramètres de division (stocks négatifs, documents) | OMJ1 et suivants |
| Copier ou modifier un code mouvement | OMJJ |
| Tolérance de livraison à l'EM | OMC0 |
| Motifs de mouvement | OMBS |
| Paramètres d'inventaire, inventaire tournant | OMBP, OMCO |`,
        keyPoints: [
          "Trois types de stock : utilisation libre, contrôle qualité, bloqué.",
          "Stocks spéciaux : K consignation fournisseur, O sous-traitance, W consignation client, E commande client.",
          "311 magasin à magasin, 301 division à division ; la commande de transfert UB pour planifier.",
          "Inventaire : MI01 document, MI04 comptage, MI07 écarts (701, 702).",
          "OMJJ pour copier un code mouvement.",
        ],
      })
      .exercise({
        kind: "simulation",
        title: "Organiser l'inventaire d'un entrepôt sans arrêter l'activité",
        level: "intermediaire",
        min: 35,
        objective: "Recommander une méthode d'inventaire et les réglages SAP associés.",
        context: `## La situation

Le responsable logistique d'Atlas Distribution :

> « Chaque fin d'année, on ferme l'entrepôt trois jours pour compter 8 000 références. On perd du chiffre d'affaires et les écarts sont énormes, surtout sur les petits articles chers. Et quand on trouve un écart, on ne sait pas d'où il vient. J'ai aussi 40 palettes d'un fournisseur en dépôt chez moi : je ne sais pas si je dois les compter. »`,
        steps: [
          "Proposez une méthode d'inventaire qui évite la fermeture annuelle.",
          "Expliquez comment classer les articles et à quelle fréquence compter chaque classe.",
          "Indiquez le réglage à faire dans la fiche article et la transaction de création des documents.",
          "Répondez à la question sur les 40 palettes en dépôt.",
          "Proposez deux mesures pour réduire les écarts et mieux les expliquer.",
          "Décrivez les étapes SAP d'un comptage, avec les transactions.",
        ],
        deliverable: "Une note de recommandation d'une page pour le responsable logistique.",
        solution: `## Recommandation

**Méthode : l'inventaire tournant (Cycle Counting).** Chaque article est compté plusieurs fois par an, par petits lots quotidiens, sans fermer l'entrepôt.

| Classe | Articles | Fréquence proposée |
|---|---|---|
| A | Forte valeur ou forte rotation (environ 10 % des références) | 6 fois par an |
| B | Valeur moyenne | 3 fois par an |
| C | Faible valeur | 1 fois par an |

## Dans SAP

- Paramétrage des classes et fréquences : SPRO, Gestion des stocks, Inventaire, Inventaire tournant (OMCO).
- Fiche article, vue Stockage général : **indicateur d'inventaire tournant** A, B ou C. L'analyse ABC **MIBC** peut le renseigner automatiquement.
- **MICN** : crée chaque jour les documents d'inventaire des articles dus.
- Puis MI04 (comptage), MI20 (écarts), MI11 (recomptage), MI07 (comptabilisation).
- Le **blocage des mouvements** se fait article par article pendant le comptage, pas pour tout l'entrepôt.

## Les 40 palettes en dépôt

C'est du **stock de consignation fournisseur** (stock spécial K). Il doit être compté, car vous en êtes responsable, mais séparément : le document d'inventaire se crée avec le code de stock spécial K (**MI01** avec stock spécial). Il n'est pas valorisé dans votre bilan.

## Réduire et expliquer les écarts

- Compter les articles A plus souvent : l'écart est détecté tôt, on retrouve la cause (erreur de préparation, de réception).
- Renseigner un **motif** lors de la comptabilisation des écarts, et suivre les écarts par motif et par magasinier.
- Fixer des **tolérances d'inventaire** par utilisateur : au-delà d'un montant, un responsable doit valider.

> Chiffrez le gain : trois jours de fermeture évités, c'est trois jours de ventes. Le client retiendra ce chiffre.`,
      })
      .quiz({
        title: "Quiz : stocks, transferts, inventaire",
        level: "intermediaire",
        min: 10,
        objective: "Valider les types de stock, les transferts et l'inventaire.",
        questions: [
          {
            question: "Quel type de stock n'est ni utilisable ni pris en compte par le MRP ?",
            options: ["Utilisation libre", "Contrôle qualité", "Bloqué", "En transit"],
            answer: 2,
            explanation: "Le stock bloqué est exclu de l'utilisation et du MRP. Le stock en contrôle qualité n'est pas utilisable mais reste en général compté par le MRP. Le stock en utilisation libre est disponible, et le stock en transit est attendu par la division réceptrice.",
            concept: "Types de stock",
          },
          {
            question: "Quel code de stock spécial désigne la consignation fournisseur ?",
            options: ["E", "K", "O", "W"],
            answer: 1,
            explanation: "K est la consignation fournisseur. E est le stock sur commande client, O le stock mis à disposition du sous-traitant, W la consignation client.",
            concept: "Stocks spéciaux",
          },
          {
            question: "Quel code mouvement transfère un stock d'un magasin à un autre dans la même division, en une étape ?",
            options: ["301", "311", "321", "351"],
            answer: 1,
            explanation: "311 est le transfert magasin à magasin en une étape. 301 est le transfert entre divisions, 321 le passage du contrôle qualité à l'utilisation libre, 351 la sortie sur commande de transfert.",
            concept: "Transferts de stock",
          },
          {
            question: "Quelle transaction comptabilise les écarts d'inventaire ?",
            options: ["MI01", "MI04", "MI07", "MI21"],
            answer: 2,
            explanation: "MI07 comptabilise les écarts (codes 701 et 702). MI01 crée le document d'inventaire, MI04 saisit le comptage, MI21 imprime les feuilles de comptage.",
            concept: "Inventaire physique",
          },
        ],
      })
      .done(),

    // ───────────── Semaine 3 · Jour 5 ─────────────
    ...day("m5", 3, 5)
      .lesson({
        title: "Valorisation et détermination automatique des comptes",
        level: "avance",
        min: 35,
        objective: "Expliquer comment SAP trouve le compte du grand livre à chaque mouvement de stock (OBYC).",
        content: `## Le principe

Le magasinier qui saisit une réception ne choisit aucun compte. SAP les trouve seul : c'est la **détermination automatique des comptes**. C'est le cœur de l'intégration MM-FI, et un sujet d'entretien incontournable.

## La chaîne de détermination

Le compte dépend de cinq éléments :

| Élément | D'où vient-il ? |
|---|---|
| Plan comptable | De la société |
| Code de regroupement de valorisation | Du périmètre de valorisation (division), via OMWD |
| Classe de valorisation | De la fiche article, vue Comptabilité 1 |
| Clé d'opération | Du code mouvement (BSX, WRX, GBB...) |
| Modificateur de compte | Du code mouvement, pour préciser GBB, PRD, KON |

La **clé d'opération** (Transaction Key) désigne la nature de l'écriture :

| Clé | Signification | Exemple |
|---|---|---|
| BSX | Écriture de stock | Débit à la réception |
| WRX | Compte d'attente GR/IR | Crédit à la réception, débit à la facture |
| GBB | Contrepartie de l'écriture de stock | Consommation, coût des ventes, rebut |
| PRD | Écart de prix | Article au prix standard acheté à un autre prix |
| KBS | Imputation, pour les achats avec type d'imputation | Reprend le compte saisi dans la commande |
| FRE, FR1 | Frais d'approvisionnement | Fret |
| UMB | Réévaluation | Changement de prix |
| DIF | Petits écarts de facture | Dans la tolérance |

Pour **GBB**, le modificateur précise le cas :

| Modificateur | Usage |
|---|---|
| VBR | Consommation interne (201, 261) |
| VAX | Sortie pour livraison client, sans objet de coûts (601) |
| VAY | Sortie pour livraison client, avec objet de coûts |
| VNG | Mise au rebut (551) |
| BSA | Reprise de stock initial (561) |
| INV | Écarts d'inventaire (701, 702) |
| ZOB | Entrée sans commande (501) |

## Le paramétrage

SPRO, **Gestion des articles, Valorisation et imputation, Détermination des comptes, Détermination des comptes sans assistant** :

1. **Définir le contrôle de valorisation** : activer le code de regroupement de valorisation.
2. **Regrouper les périmètres de valorisation** (OMWD) : même code pour les divisions qui partagent les mêmes comptes.
3. **Définir les classes de valorisation** (OMSK) : référence de catégorie de comptes, classes, lien avec les types d'article.
4. **Définir le regroupement des comptes pour les codes mouvement** (OMWN) : code mouvement vers clé et modificateur.
5. **Paramétrer les comptabilisations automatiques** (**OBYC**) : pour chaque clé, plan comptable, modificateur et classe de valorisation, saisir le compte.

La **simulation** (bouton dans le même nœud, ou OMWB) montre les comptes trouvés pour une division, un article et un code mouvement.

## Prix standard et prix moyen : l'effet comptable

Article acheté 110 alors que son prix de fiche est 100, pour 10 pièces :

| Code prix | Stock (BSX) | Écart (PRD) | GR/IR (WRX) |
|---|---|---|---|
| S, prix standard | Débit 1 000 | Débit 100 | Crédit 1 100 |
| V, prix moyen pondéré | Débit 1 100 | | Crédit 1 100 |

Avec V, le prix moyen est recalculé : (valeur du stock + valeur de l'entrée) / (quantité totale).

## Diagnostiquer une erreur

Message classique : « La détermination de compte pour l'écriture GBB VBR n'est pas possible ». Lecture : il manque une ligne dans OBYC pour la clé GBB, le modificateur VBR et la classe de valorisation de l'article. On vérifie la classe dans MM03, puis on complète OBYC avec le compte fourni par la finance.

> Le consultant MM ne choisit pas les comptes : il demande à la finance « quel compte pour telle nature d'opération » et le saisit. Mais il doit savoir lire et expliquer OBYC.`,
        keyPoints: [
          "Le compte dépend du plan comptable, du code de regroupement, de la classe de valorisation, de la clé d'opération et du modificateur.",
          "BSX stock, WRX GR/IR, GBB contrepartie, PRD écart de prix.",
          "GBB se précise par modificateur : VBR consommation, VAX vente, VNG rebut, INV inventaire.",
          "Tout se saisit dans OBYC ; la simulation montre les comptes trouvés.",
          "Prix standard : l'écart va en PRD ; prix moyen : l'écart entre dans le stock.",
        ],
      })
      .exercise({
        title: "Lire les écritures et diagnostiquer une erreur de compte",
        level: "avance",
        min: 40,
        objective: "Prévoir les écritures de quatre mouvements et résoudre un message d'erreur OBYC.",
        context: `## Données

Article **A** : marchandise, classe de valorisation 3100, code prix **V**, prix moyen 50 MAD, stock 100 pièces.
Article **B** : produit fini, classe 7920, code prix **S**, prix standard 200 MAD.

## Mouvements

1. EM sur commande de 100 pièces de A à 56 MAD.
2. Sortie de 20 pièces de A vers un centre de coûts (201).
3. EM sur commande de 10 pièces de B achetées exceptionnellement à 215 MAD.
4. Mise au rebut de 5 pièces de A (551) : SAP répond « Détermination de compte pour l'écriture GBB VNG impossible ».`,
        steps: [
          "Pour le mouvement 1, donnez l'écriture et calculez le nouveau prix moyen de A.",
          "Pour le mouvement 2, donnez l'écriture, la clé et le modificateur utilisés.",
          "Pour le mouvement 3, donnez l'écriture avec les clés.",
          "Pour le mouvement 4, expliquez le message et les étapes de résolution.",
          "Indiquez la transaction qui permet de simuler la détermination des comptes.",
        ],
        deliverable: "Les quatre écritures commentées et une procédure de diagnostic en 4 étapes.",
        solution: `## Mouvement 1 : EM de 100 A à 56

| Compte | Clé | Débit | Crédit |
|---|---|---|---|
| Stock marchandises | BSX | 5 600 | |
| GR/IR | WRX | | 5 600 |

Nouveau prix moyen : (100 × 50 + 5 600) / 200 = 10 600 / 200 = **53 MAD**.

## Mouvement 2 : sortie de 20 A vers centre de coûts

Valorisée au prix moyen courant, 53 : 1 060 MAD.

| Compte | Clé | Débit | Crédit |
|---|---|---|---|
| Consommation, imputée au centre de coûts | GBB, modificateur VBR | 1 060 | |
| Stock marchandises | BSX | | 1 060 |

## Mouvement 3 : EM de 10 B à 215, prix standard 200

| Compte | Clé | Débit | Crédit |
|---|---|---|---|
| Stock produits finis | BSX | 2 000 | |
| Écart de prix | PRD | 150 | |
| GR/IR | WRX | | 2 150 |

Le stock reste valorisé à 200 ; l'écart de 15 par pièce part en charge.

## Mouvement 4 : le message d'erreur

Lecture : pour la clé **GBB**, le modificateur **VNG** (rebut) et la classe de valorisation **3100**, aucun compte n'est défini dans OBYC pour ce plan comptable et ce code de regroupement.

Procédure :

1. MM03, vue Comptabilité 1 : confirmer la classe de valorisation (3100).
2. OMWD : relever le code de regroupement de valorisation de la division.
3. OBYC, clé GBB : chercher la ligne code de regroupement, VNG, 3100. Elle manque.
4. Demander à la finance le compte de charge pour les mises au rebut, l'ajouter, sauvegarder dans un ordre de transport, retester.

Simulation : **OMWB** (ou le bouton Simulation dans le nœud de détermination des comptes).

> Un message de détermination de compte donne toujours la clé et le modificateur. Lisez-le attentivement : la solution est dedans.`,
        tips: ["Apprenez par cœur : BSX, WRX, GBB, PRD et les modificateurs VBR, VAX, VNG, INV. C'est une question d'entretien quasi certaine."],
      })
      .quiz({
        title: "Quiz : valorisation et comptes",
        level: "avance",
        min: 10,
        objective: "Valider la détermination automatique des comptes.",
        questions: [
          {
            question: "Quelle clé d'opération correspond à l'écriture de stock ?",
            options: ["WRX", "BSX", "GBB", "PRD"],
            answer: 1,
            explanation: "BSX est l'écriture de stock. WRX est le compte d'attente GR/IR, GBB la contrepartie des écritures de stock, PRD l'écart de prix.",
            concept: "Clés d'opération OBYC",
          },
          {
            question: "Un article au prix standard de 100 est réceptionné à 108 pour une pièce. Que se passe-t-il ?",
            options: ["Le stock est débité de 108", "Le stock est débité de 100 et l'écart de prix de 8", "Le prix standard passe à 108", "La réception est refusée"],
            answer: 1,
            explanation: "Au prix standard, le stock est valorisé à 100 et l'écart de 8 est comptabilisé sur le compte d'écart de prix (PRD). Le prix standard ne change pas. C'est avec le prix moyen pondéré que le stock serait débité de 108.",
            concept: "Prix standard et prix moyen pondéré",
          },
          {
            question: "Quel champ de la fiche article relie l'article aux comptes de stock ?",
            options: ["Le groupe de marchandises", "La classe de valorisation", "Le groupe d'acheteurs", "Le type de MRP"],
            answer: 1,
            explanation: "La classe de valorisation, dans la vue Comptabilité 1, est l'un des critères d'OBYC. Le groupe de marchandises sert aux achats et aux statistiques, le groupe d'acheteurs et le type de MRP n'ont aucun rôle comptable.",
            concept: "Classe de valorisation",
          },
          {
            question: "Quel modificateur de GBB est utilisé pour une sortie vers un centre de coûts (201) ?",
            options: ["VAX", "VBR", "VNG", "INV"],
            answer: 1,
            explanation: "VBR désigne la consommation interne. VAX sert aux sorties pour livraison client, VNG aux mises au rebut, INV aux écarts d'inventaire.",
            concept: "Modificateurs de GBB",
          },
        ],
      })
      .done(),
  ],
  useCases: [
    {
      id: "m5-uc1",
      moduleId: "m5",
      title: "Des stocks négatifs en fin de mois",
      client: "Usine agroalimentaire travaillant en 3 × 8",
      situation: "La production consomme des matières avant que la réception soit saisie par le magasin. SAP refuse la sortie pour stock insuffisant et la ligne s'arrête.",
      challenge: "Ne pas bloquer la production, sans fausser durablement le stock ni la valorisation.",
      approach: [
        "Analyser l'écart de temps entre arrivée physique et saisie de la réception.",
        "Mettre en place la réception sur terminal mobile au quai.",
        "En solution d'attente, autoriser les stocks négatifs sur le magasin de production (périmètre de valorisation, magasin et fiche article).",
        "Suivre chaque matin la liste des stocks négatifs et les régulariser dans la journée.",
      ],
      outcome: "Les arrêts de ligne disparaissent ; les stocks négatifs sont régularisés chaque jour puis supprimés après le déploiement des terminaux.",
      lesson: "Les stocks négatifs sont un outil temporaire. La vraie cause est un décalage entre flux physique et saisie.",
    },
  ],
  glossary: [
    { term: "Code mouvement (Movement Type)", definition: "Clé à 3 chiffres identifiant la nature d'un mouvement de stock : 101, 201, 311, 601.", moduleId: "m5" },
    { term: "Entrée de marchandises (EM, Goods Receipt)", definition: "Mouvement qui augmente le stock, par exemple la réception d'une commande d'achat.", moduleId: "m5" },
    { term: "Sortie de marchandises (SM, Goods Issue)", definition: "Mouvement qui diminue le stock : consommation ou livraison à un client.", moduleId: "m5" },
    { term: "Document article", definition: "Trace logistique d'un mouvement de stock, stockée dans la table MATDOC.", moduleId: "m5" },
    { term: "Stock en utilisation libre", definition: "Stock disponible sans restriction pour la consommation ou la vente.", moduleId: "m5" },
    { term: "Stock spécial", definition: "Stock géré séparément car il appartient à un tiers ou est réservé : consignation, sous-traitance, commande client.", moduleId: "m5" },
    { term: "Commande de transfert (STO)", definition: "Commande d'achat de type UB entre deux divisions, pour planifier et suivre un transfert de stock.", moduleId: "m5" },
    { term: "Réservation", definition: "Demande anticipée de sortie de stock pour une date et un objet donnés.", moduleId: "m5" },
    { term: "Inventaire tournant (Cycle Counting)", definition: "Méthode d'inventaire où les articles sont comptés à intervalles réguliers selon leur classe ABC.", moduleId: "m5" },
    { term: "OBYC", definition: "Transaction de paramétrage des comptes pour les écritures automatiques de la gestion des articles.", moduleId: "m5" },
    { term: "Clé d'opération", definition: "Clé (BSX, WRX, GBB, PRD) qui désigne la nature d'une écriture automatique.", moduleId: "m5" },
    { term: "Prix moyen pondéré (V)", definition: "Méthode de valorisation où le prix du stock est recalculé à chaque entrée.", moduleId: "m5" },
    { term: "Prix standard (S)", definition: "Méthode de valorisation à prix fixe ; les écarts d'achat sont comptabilisés à part.", moduleId: "m5" },
  ],
  faq: [
    { q: "Pourquoi MIGO refuse-t-elle ma réception avec « Périodes comptables non ouvertes » ?", a: "La période logistique de la société n'est pas ouverte. La clôture de période MM se fait avec MMPV (ou l'app équivalente), et la finance ouvre aussi les périodes comptables dans OB52. En système d'entraînement, c'est l'erreur la plus fréquente.", moduleId: "m5" },
    { q: "Quelle différence entre un transfert physique et un transfert d'écriture ?", a: "Le transfert physique déplace la marchandise (magasin, division). Le transfert d'écriture change son statut ou son identité sans la déplacer : du contrôle qualité vers l'utilisation libre, d'un article à un autre.", moduleId: "m5" },
    { q: "Dois-je connaître les comptes par cœur ?", a: "Non. Les numéros de comptes dépendent de chaque client. Ce qu'il faut maîtriser, ce sont les clés d'opération, les modificateurs et la logique de détermination.", moduleId: "m5" },
  ],
};
