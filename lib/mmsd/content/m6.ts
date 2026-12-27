import type { ModuleContent } from "../types";
import { day } from "./h";

export const m6: ModuleContent = {
  moduleId: "m6",
  activities: [
    // ───────────── Semaine 4 · Jour 1 ─────────────
    ...day("m6", 4, 1)
      .lesson({
        title: "Le contrôle des factures fournisseurs",
        level: "debutant",
        min: 30,
        objective: "Saisir une facture fournisseur dans MIRO et expliquer le rapprochement à trois.",
        content: `## La dernière étape logistique du P2P

Le **contrôle des factures** (Logistics Invoice Verification, LIV) appartient à MM, pas à FI. Il vérifie la facture du fournisseur par rapport à la commande et à la réception, puis crée la dette fournisseur en comptabilité.

## Le rapprochement à trois

SAP compare trois documents (three-way match) :

| Document | Ce qu'il apporte |
|---|---|
| Commande | Le **prix** convenu et la quantité commandée |
| Entrée de marchandises | La **quantité** réellement reçue |
| Facture | Le prix et la quantité **facturés** |

Si la facture correspond, elle est libre pour le paiement. Si l'écart dépasse les tolérances, la facture est comptabilisée mais **bloquée au paiement**.

## Saisir une facture dans MIRO

1. **MIRO**, opération **Facture**.
2. En-tête : **date de facture**, **référence** (numéro de facture du fournisseur), **montant TTC**, cocher **Calculer taxes** ou saisir le montant de TVA.
3. Référence : **Commande** (ou bon de livraison, ou lettre de voiture), numéro de commande, Entrée.
4. SAP propose les postes avec les quantités **réceptionnées et non encore facturées**.
5. Le **solde** en haut à droite doit être **zéro** et le voyant **vert**.
6. **Simuler** pour voir les écritures, puis **Enregistrer**.

## Les écritures

Facture conforme, 300 pièces à 45 MAD, TVA 20 % :

| Compte | Débit | Crédit |
|---|---|---|
| GR/IR (clé WRX) | 13 500 | |
| TVA déductible | 2 700 | |
| Fournisseur | | 16 200 |

Le compte **GR/IR** (Goods Receipt / Invoice Receipt), crédité à la réception, est débité à la facture : il est **soldé** quand réception et facture concordent. Son solde représente à tout moment les marchandises reçues non facturées, ou facturées non reçues.

## Deux documents, encore

MIRO crée un **document de facture MM** (tables RBKP en-tête, RSEG postes) et une **pièce comptable FI**. Affichage : **MIR4** ; liste : **MIR5** ou **MIR6**.

## Contrôle de facture basé sur l'EM

Si la case **Contrôle de facture basé sur l'EM** est cochée dans la commande (elle vient du fournisseur), chaque facture est rattachée à **une réception précise**. On ne peut pas facturer avant d'avoir réceptionné. C'est le réglage recommandé pour un contrôle strict.

## Les autres opérations de MIRO

| Opération | Usage |
|---|---|
| Avoir | Le fournisseur rembourse une quantité (retour, erreur de quantité) |
| Charge ultérieure | Coût supplémentaire sans quantité (hausse de prix, fret facturé après) |
| Crédit ultérieur | Baisse de prix sans quantité |

**MR8M** annule une facture. **MIR7** préenregistre une facture incomplète (Park) pour la terminer plus tard. **MRRL** crée les factures automatiquement à partir des réceptions (autofacturation, ERS).

En Fiori : Créer une facture fournisseur, Gérer les factures fournisseurs.`,
        keyPoints: [
          "Le contrôle des factures (MIRO) fait partie de MM et alimente FI.",
          "Rapprochement à trois : commande (prix), réception (quantité), facture.",
          "La facture débite le GR/IR et crédite le fournisseur ; le GR/IR se solde.",
          "Contrôle de facture basé sur l'EM : pas de facture sans réception.",
          "MR8M annule, MIR7 préenregistre, MRRL fait l'autofacturation.",
        ],
      })
      .exercise({
        title: "Saisir une facture conforme et lire le GR/IR",
        level: "debutant",
        min: 35,
        objective: "Comptabiliser la facture d'une commande réceptionnée et vérifier le solde du compte GR/IR.",
        context: `Électro Fournitures envoie sa facture **EF-2041** pour les 300 disjoncteurs réceptionnés et les 10 cartons de papier : 13 500 + 1 800 = 15 300 MAD hors taxes, TVA 20 %.`,
        steps: [
          "Calculez le montant TTC attendu.",
          "MIRO : opération Facture, date du jour, référence EF-2041, montant TTC, cochez Calculer taxes, choisissez le code TVA.",
          "Saisissez le numéro de commande et validez. Contrôlez les quantités proposées.",
          "Vérifiez que le solde est à zéro, puis Simuler.",
          "Enregistrez, puis affichez la facture (MIR4) et ses documents de suite.",
          "Dans ME23N, onglet Historique de commande du poste 10 : relevez les lignes EM et facture.",
          "Répondez : quel est le solde du GR/IR pour le poste 10 ? Et que se passerait-il si le fournisseur avait facturé les 500 pièces ?",
        ],
        deliverable: "Le numéro du document de facture, l'écriture simulée, et la réponse aux deux questions.",
        solution: `## Montant

15 300 × 1,20 = **18 360 MAD TTC** (TVA 3 060).

## Écriture

| Compte | Débit | Crédit |
|---|---|---|
| GR/IR, poste 10 | 13 500 | |
| GR/IR, poste 20 | 1 800 | |
| TVA déductible | 3 060 | |
| Fournisseur Électro Fournitures | | 18 360 |

## Historique de commande, poste 10

- EM : 300 pièces, 13 500 MAD.
- Facture : 300 pièces, 13 500 MAD.

Le GR/IR du poste est **soldé** : 13 500 au crédit à la réception, 13 500 au débit à la facture. Il reste 200 pièces à livrer et à facturer.

## Si le fournisseur avait facturé 500 pièces

- Avec le **contrôle de facture basé sur l'EM** : SAP ne propose que les 300 pièces réceptionnées. On ne peut pas comptabiliser les 200 autres ; la facture doit être réduite ou préenregistrée.
- Sans ce contrôle : la facture de 500 est comptabilisée mais **bloquée au paiement pour écart de quantité** (quantité facturée supérieure à la quantité reçue). Elle sera débloquée automatiquement quand les 200 pièces seront réceptionnées.

> Si le solde de MIRO n'est pas à zéro, la cause est presque toujours : le montant saisi est hors taxes, le code TVA est faux, ou le fournisseur facture un prix différent de la commande.`,
      })
      .quiz({
        title: "Quiz : contrôle des factures",
        level: "debutant",
        min: 10,
        objective: "Valider le rapprochement à trois et les écritures de facture.",
        questions: [
          {
            question: "Quels documents sont comparés dans le rapprochement à trois ?",
            options: ["Demande d'achat, commande, facture", "Commande, entrée de marchandises, facture", "Commande, facture, paiement", "Appel d'offres, commande, entrée de marchandises"],
            answer: 1,
            explanation: "Le rapprochement à trois compare la commande (prix), l'entrée de marchandises (quantité reçue) et la facture. La demande d'achat, le paiement et l'appel d'offres n'entrent pas dans ce contrôle.",
            concept: "Rapprochement à trois",
          },
          {
            question: "Quelle écriture passe MIRO pour une facture conforme d'un article stocké ?",
            options: ["Débit stock, crédit fournisseur", "Débit GR/IR, crédit fournisseur", "Débit fournisseur, crédit banque", "Débit GR/IR, crédit stock"],
            answer: 1,
            explanation: "La facture débite le compte d'attente GR/IR (crédité à la réception) et crédite le fournisseur, plus la TVA. Le stock a déjà été débité à la réception. Le paiement se fait plus tard dans FI.",
            concept: "Compte GR/IR",
          },
          {
            question: "À quel module appartient la transaction MIRO ?",
            options: ["FI", "MM", "SD", "CO"],
            answer: 1,
            explanation: "Le contrôle logistique des factures fait partie de MM, car il s'appuie sur la commande et la réception. Il génère ensuite une pièce dans FI.",
            concept: "Contrôle logistique des factures",
          },
          {
            question: "Quelle transaction annule une facture fournisseur saisie dans MIRO ?",
            options: ["MIR7", "MR8M", "MRBR", "MR11"],
            answer: 1,
            explanation: "MR8M annule le document de facture. MIR7 préenregistre, MRBR libère les factures bloquées, MR11 gère les soldes du compte GR/IR.",
            concept: "Transactions du contrôle des factures",
          },
        ],
      })
      .done(),

    // ───────────── Semaine 4 · Jour 2 ─────────────
    ...day("m6", 4, 2)
      .lesson({
        title: "Tolérances, blocages de factures et gestion du GR/IR",
        level: "intermediaire",
        min: 30,
        objective: "Expliquer pourquoi une facture est bloquée, comment la libérer et comment paramétrer les tolérances.",
        content: `## Quand une facture est-elle bloquée ?

Une facture avec écart est **comptabilisée** (la dette existe) mais **bloquée au paiement** : le programme de paiement l'ignore. Motifs de blocage par poste :

| Motif | Écart | Exemple |
|---|---|---|
| P | Prix | Facturé 48, commandé 45 |
| M | Quantité | Facturé 500, reçu 300 |
| D | Date | Facturé avant la date de livraison prévue |
| Q | Qualité | Lot d'inspection non décidé |

S'y ajoutent le blocage **manuel** et le blocage **aléatoire** (contrôle par sondage).

## Les clés de tolérance

Les limites sont définies **par société** dans SPRO, **Contrôle des factures (logistique), Blocage de factures, Fixer les limites de tolérance** (**OMR6**). Chaque clé a une limite inférieure et supérieure, en **valeur absolue** et en **pourcentage**.

| Clé | Contrôle |
|---|---|
| PP | Écart de prix : (prix facturé − prix commande) × quantité |
| DQ | Écart de quantité : dépassement de quantité × prix |
| DW | Écart de quantité quand l'EM est à zéro |
| ST | Écart de date : jours d'avance × valeur |
| BD | Petits écarts : en dessous, le solde est passé automatiquement en compte d'écart |
| AN, AP | Montant maximal d'un poste sans, ou avec, référence à une commande |
| KW, BW, LA | Coûts indirects, commandes-cadres à limite |

Exemple : PP avec limite supérieure de 5 % et 50 MAD. Une facture à 46 pour 45 commandé, sur 300 pièces : écart de 300 MAD, soit 2,2 %. Le pourcentage passe, mais la valeur absolue de 50 est dépassée : **blocage**. Il suffit qu'une limite soit dépassée.

## Que devient l'écart de prix ?

Si la facture est comptabilisée à un prix différent de la commande :

- article au **prix moyen pondéré** : l'écart est imputé au **stock** (si le stock couvre la quantité), le prix moyen change ;
- article au **prix standard** : l'écart va en **compte d'écart de prix** (PRD).

## Libérer les factures bloquées

**MRBR** liste les factures bloquées. Deux modes :

- **libération automatique** : supprime les blocages dont le motif a disparu (la réception manquante a été saisie, la date est atteinte). À planifier en job quotidien ;
- **libération manuelle** : un responsable accepte l'écart et supprime le motif de blocage.

Mais la bonne réponse à un écart de prix est souvent en amont : corriger la commande ou la fiche infos-achats, ou demander un avoir au fournisseur.

## Gérer le compte GR/IR

Certains écarts ne se solderont jamais : 200 pièces reçues, 198 facturées, le fournisseur n'enverra plus rien. Le compte GR/IR garde un solde.

**MR11** (gestion des comptes d'attente) liste ces postes et les solde : l'écart est passé contre le stock ou le compte d'écart. À faire à chaque clôture, avec la comptabilité.

## Paramétrage complémentaire

| Besoin | Où |
|---|---|
| Activer le blocage par montant de poste | Blocage de factures, Activer le contrôle du montant du poste |
| Blocage aléatoire | Blocage de factures, Blocage aléatoire |
| Valeurs par défaut de MIRO (code TVA, EM basée sur facture) | Entrée de factures, Gérer les valeurs par défaut |
| Références en double (même fournisseur, même référence) | Entrée de factures, Activer le contrôle des doublons |
| Écritures directes sur compte général ou article dans MIRO | Entrée de factures, Activer l'écriture directe |

Dans S/4HANA, les factures bloquées se gèrent aussi dans Fiori (Gérer les factures fournisseurs, Libérer les factures bloquées) et peuvent suivre un workflow flexible.`,
        keyPoints: [
          "Une facture avec écart est comptabilisée mais bloquée au paiement.",
          "Motifs : P prix, M quantité, D date, Q qualité.",
          "Tolérances par société dans OMR6 : PP prix, DQ quantité, ST date, BD petits écarts.",
          "MRBR libère les factures, automatiquement ou manuellement.",
          "MR11 solde les écarts restants du compte GR/IR à la clôture.",
        ],
      })
      .exercise({
        kind: "simulation",
        title: "Trop de factures bloquées : mener l'analyse",
        level: "intermediaire",
        min: 40,
        objective: "Analyser une liste de factures bloquées et proposer des actions par cause.",
        context: `## La situation

Le chef comptable d'Atlas Distribution vous transmet l'extrait de MRBR. 420 factures sont bloquées. Les fournisseurs appellent et menacent de suspendre les livraisons.

| Motif | Nombre | Observation |
|---|---|---|
| Prix (P) | 230 | 180 d'entre elles ont un écart inférieur à 20 MAD |
| Quantité (M) | 140 | Dans 110 cas, la marchandise est arrivée mais la réception n'est pas saisie |
| Date (D) | 50 | Factures arrivées avec la marchandise, avant la date de livraison prévue |

Tolérances actuelles en OMR6 : PP à 0 %, 0 MAD. DQ à 0. ST à 0. BD à 0. Aucun job MRBR n'est planifié.`,
        steps: [
          "Pour chaque motif, identifiez la cause racine.",
          "Proposez de nouvelles tolérances raisonnables, à faire valider par la direction financière.",
          "Proposez une action d'organisation pour les réceptions non saisies.",
          "Proposez un traitement technique pour les blocages de date et de quantité qui se résolvent seuls.",
          "Estimez combien de factures resteraient bloquées après vos actions.",
          "Rédigez en 5 lignes la synthèse pour le chef comptable.",
        ],
        deliverable: "Un plan d'action en tableau (cause, action, responsable, effet attendu) et une synthèse de 5 lignes.",
        solution: `## Plan d'action

| Motif | Cause racine | Action | Responsable | Effet |
|---|---|---|---|---|
| Prix, écart sous 20 MAD (180) | Tolérance à zéro : le moindre arrondi bloque | PP : 2 % et 20 MAD en limite supérieure ; BD : 5 MAD | Finance décide, consultant paramètre OMR6 | 180 factures ne seraient plus bloquées |
| Prix, écart significatif (50) | Prix de commande faux ou hausse non négociée | Mettre à jour les fiches infos-achats ; demander un avoir ou corriger la commande | Acheteurs | Traitement au cas par cas |
| Quantité, réception non saisie (110) | Le magasin saisit en retard | Saisie des réceptions le jour même, liste quotidienne des commandes livrées non réceptionnées | Logistique | Blocages levés dès la réception |
| Quantité, vrai écart (30) | Sur-facturation | Demander un avoir | Acheteurs, comptabilité | Cas par cas |
| Date (50) | Tolérance à zéro alors que le fournisseur livre en avance | ST : tolérance en valeur × jours, ou accepter l'avance | Finance | Les 50 disparaissent |
| Tous | Aucun job de libération | Planifier MRBR en libération automatique chaque nuit | Consultant, exploitation | Les blocages résolus sont levés sans intervention |

## Estimation

Restent environ **80 factures** réellement à traiter (50 écarts de prix significatifs et 30 écarts de quantité réels), contre 420.

## Synthèse

« Sur 420 factures bloquées, 340 le sont à cause de réglages trop stricts ou de réceptions saisies en retard, pas à cause de vrais litiges. Nous proposons des tolérances de 2 % et 20 MAD, à valider par vous, un job de libération automatique chaque nuit et une saisie des réceptions le jour même. Il restera environ 80 vrais écarts à traiter avec les acheteurs. Les prix d'achat seront fiabilisés dans les fiches infos-achats pour éviter leur retour. »

> La tolérance est une **décision de la finance**, pas du consultant. Vous apportez l'analyse et les options ; le client choisit le niveau de risque.`,
        tips: ["Présentez toujours les chiffres avant et après. Un plan d'action sans estimation d'effet ne convainc personne."],
      })
      .quiz({
        title: "Quiz : tolérances et blocages",
        level: "intermediaire",
        min: 10,
        objective: "Valider les clés de tolérance et le traitement des factures bloquées.",
        questions: [
          {
            question: "Quelle clé de tolérance contrôle l'écart de prix entre facture et commande ?",
            options: ["DQ", "PP", "ST", "BD"],
            answer: 1,
            explanation: "PP contrôle l'écart de prix. DQ contrôle l'écart de quantité, ST l'écart de date, BD les petits écarts soldés automatiquement.",
            concept: "Clés de tolérance OMR6",
          },
          {
            question: "Que signifie « facture bloquée » dans le contrôle des factures ?",
            options: ["La facture n'est pas enregistrée", "La facture est comptabilisée mais ne peut pas être payée", "Le fournisseur est bloqué", "La commande est annulée"],
            answer: 1,
            explanation: "La pièce comptable existe, mais un blocage de paiement empêche le programme de paiement de la régler. Le fournisseur et la commande ne sont pas bloqués.",
            concept: "Blocage au paiement",
          },
          {
            question: "Avec quelle transaction libère-t-on les factures bloquées ?",
            options: ["MR11", "MRBR", "MIR7", "MR8M"],
            answer: 1,
            explanation: "MRBR libère les factures bloquées, manuellement ou automatiquement. MR11 traite les soldes du GR/IR, MIR7 préenregistre, MR8M annule.",
            concept: "Libération des factures (MRBR)",
          },
          {
            question: "200 pièces ont été reçues, 198 facturées, et le fournisseur ne facturera jamais les 2 dernières. Quel outil solde l'écart ?",
            options: ["MRBR", "MR11", "MIGO avec le code 102", "ME22N"],
            answer: 1,
            explanation: "MR11 solde les écarts de quantité entre réception et facture sur le compte GR/IR. MRBR ne traite que les blocages de paiement. Annuler la réception fausserait le stock, et modifier la commande ne solde pas le compte.",
            concept: "Gestion du GR/IR (MR11)",
          },
        ],
      })
      .done(),

    // ───────────── Semaine 4 · Jour 3 ─────────────
    ...day("m6", 4, 3)
      .lesson({
        title: "Les bases du MRP pour un consultant MM",
        level: "intermediaire",
        min: 30,
        objective: "Comprendre comment le MRP crée les demandes d'achat et lire la liste des besoins et des stocks.",
        content: `## À quoi sert le MRP ?

Le **MRP** (Material Requirements Planning, calcul des besoins) répond à trois questions pour chaque article : **quoi** approvisionner, **combien** et **quand**. Il compare les besoins et les ressources, et crée des **propositions d'approvisionnement** en cas de manque.

Le MRP appartient au module PP, mais le consultant MM doit le comprendre : c'est lui qui génère la plupart des demandes d'achat.

## Le calcul

**Ressources** : stock disponible, commandes d'achat ouvertes, demandes d'achat fermes, ordres de fabrication.
**Besoins** : commandes client, livraisons, réservations, besoins prévisionnels, stock de sécurité.

Si besoins supérieurs aux ressources à une date, le MRP crée :

- un **ordre planifié** (article fabriqué, ou acheté selon le réglage), ou
- une **demande d'achat** (article acheté), ou
- une **échéance** de programme de livraison.

Il calcule la date à rebours : date du besoin, moins le **temps de réception**, moins le **délai de livraison prévisionnel**, moins le **délai de traitement des achats**.

## Les champs MRP de la fiche article

| Vue | Champ | Rôle |
|---|---|---|
| MRP 1 | Type de MRP | PD : calcul déterministe sur les besoins ; VB : point de commande manuel ; VM : point de commande automatique ; ND : pas de planification |
| MRP 1 | Point de commande | Seuil de déclenchement pour VB |
| MRP 1 | Gestionnaire MRP | Responsable de la planification |
| MRP 1 | Taille de lot | EX : au besoin exact ; FX : lot fixe ; HB : jusqu'au stock maximal ; WB : lot hebdomadaire |
| MRP 1 | Valeur d'arrondi, lot minimal, lot maximal | Ajustent la quantité |
| MRP 2 | Type d'approvisionnement | F : externe (achat) ; E : interne (fabrication) ; X : les deux |
| MRP 2 | Délai de livraison prévisionnel, temps de réception | Calcul des dates |
| MRP 2 | Stock de sécurité | Stock minimal protégé |
| MRP 3 | Contrôle de disponibilité, groupe de stratégie | Lien avec les ventes |
| MRP 4 | Magasins exclus du MRP | |

## Deux logiques à distinguer

- **Planification sur besoins (PD)** : le MRP réagit aux besoins réels et prévus. Pour les articles importants.
- **Planification sur consommation (VB, VM)** : quand le stock passe sous le **point de commande**, on réapprovisionne, sans regarder les besoins futurs. Pour les consommables et articles de faible valeur.

## Lancer et lire

| Transaction | Usage |
|---|---|
| MD01N | MRP Live (S/4HANA), calcul en mémoire |
| MD03 | Calcul pour un article, à un niveau |
| MD04 | **Liste des besoins et des stocks**, en temps réel |
| MD05 | Liste MRP, résultat figé du dernier calcul |
| MD06, MD07 | Vues collectives par gestionnaire MRP |

**MD04** est l'écran à connaître : chaque ligne est un élément (stock, commande, demande d'achat, commande client), avec sa date, sa quantité et la **quantité disponible** cumulée. Les **messages d'exception** signalent les problèmes (avancer, repousser, annuler). En Fiori : Surveiller la couverture des articles, Gérer les besoins en articles.

## Le lien avec les achats

Pour que le MRP crée des demandes d'achat **avec source** (prêtes à devenir des commandes), il faut un répertoire des sources avec la colonne MRP renseignée, ou un quota. **ME59N** transforme alors les demandes en commandes automatiquement, si la case Commande automatique est cochée dans la fiche article et chez le fournisseur.

## Paramétrage de base

Le MRP s'active par division (OMDU), avec des paramètres de division (OPPQ) et des groupes MRP. C'est le domaine du consultant PP ; sachez que cela existe.`,
        keyPoints: [
          "Le MRP compare besoins et ressources et crée demandes d'achat ou ordres planifiés.",
          "Type de MRP : PD sur besoins, VB sur point de commande, ND aucune planification.",
          "Taille de lot (EX, FX, HB) et délais déterminent quantité et dates.",
          "MD04 est la liste des besoins et des stocks ; MD01N lance MRP Live.",
          "Répertoire des sources avec indicateur MRP : demandes d'achat créées avec source.",
        ],
      })
      .exercise({
        title: "Calculer à la main ce que le MRP va proposer",
        level: "intermediaire",
        min: 35,
        objective: "Dérouler un calcul MRP simple et le comparer à MD04.",
        context: `## Données de l'article Disjoncteur 16A, division 1710

- Stock en utilisation libre : **200** pièces. Stock de sécurité : **50**.
- Type de MRP PD, taille de lot **FX** avec lot fixe de **300**.
- Délai de livraison prévisionnel : **7 jours**. Temps de réception : **1 jour**.
- Commande d'achat ouverte : 200 pièces, livraison prévue au jour **J+5**.
- Commandes client : 250 pièces au jour **J+3** ; 400 pièces au jour **J+12**.`,
        steps: [
          "Dressez le tableau chronologique : date, élément, quantité, disponible cumulé. Commencez par le stock moins le stock de sécurité.",
          "Repérez les dates où le disponible devient négatif.",
          "Pour chaque manque, calculez la quantité proposée selon la taille de lot.",
          "Calculez la date à laquelle la demande d'achat doit être lancée (date de besoin moins délais).",
          "Dites si un manque ne peut pas être couvert à temps et ce que le MRP signalera.",
          "Si vous avez un système, saisissez ces données, lancez MD03 et comparez avec MD04.",
        ],
        deliverable: "Le tableau de calcul et la liste des propositions du MRP, avec dates.",
        solution: `## Tableau

| Date | Élément | Quantité | Disponible |
|---|---|---|---|
| Aujourd'hui | Stock | +200 | 200 |
| Aujourd'hui | Stock de sécurité | −50 | 150 |
| J+3 | Commande client | −250 | **−100** |
| J+5 | Commande d'achat | +200 | 100 |
| J+12 | Commande client | −400 | **−300** |

## Propositions

**Manque de 100 à J+3.** Le MRP crée une demande d'achat d'un lot fixe de **300**, besoin au J+3. Date de lancement : J+3 − 1 (réception) − 7 (livraison) = **J−5**, donc dans le passé. Le MRP crée quand même la proposition, avec un **message d'exception** du type « date de début dans le passé ». Il proposera aussi d'**avancer** la commande d'achat de J+5.

Après cette demande, le disponible redevient : −100 + 300 = 200 à J+3, puis 400 à J+5, puis 0 à J+12 (400 − 400). Il n'y a alors **plus de manque à J+12**.

## Ce qu'il faut retenir

- Le stock de sécurité est retiré du disponible dès le départ.
- Avec un lot fixe, la quantité proposée dépasse souvent le manque : le surplus couvre les besoins suivants.
- Le MRP ne résout pas un retard, il le **signale**. C'est au gestionnaire d'agir : relancer le fournisseur, avancer la commande, prévenir le client.

> Dans MD04, la colonne Disponible cumule exactement ce calcul. Savoir le refaire à la main permet d'expliquer n'importe quelle proposition du MRP à un utilisateur qui ne lui fait pas confiance.`,
      })
      .quiz({
        title: "Quiz : MRP",
        level: "intermediaire",
        min: 10,
        objective: "Valider les notions de base du MRP.",
        questions: [
          {
            question: "Quel type de MRP déclenche un réapprovisionnement quand le stock passe sous un seuil ?",
            options: ["PD", "VB", "ND", "EX"],
            answer: 1,
            explanation: "VB est la planification sur point de commande manuel. PD planifie sur les besoins, ND désactive la planification, et EX est une taille de lot, pas un type de MRP.",
            concept: "Types de MRP",
          },
          {
            question: "Quelle transaction affiche en temps réel la liste des besoins et des stocks d'un article ?",
            options: ["MD01N", "MD04", "MD05", "MMBE"],
            answer: 1,
            explanation: "MD04 montre la situation actuelle : stock, besoins, ressources, disponible. MD01N lance le calcul, MD05 affiche le résultat figé du dernier calcul, MMBE ne montre que les stocks.",
            concept: "Liste des besoins et des stocks (MD04)",
          },
          {
            question: "Que crée le MRP pour un article acheté en cas de manque ?",
            options: ["Une commande client", "Une demande d'achat (ou un ordre planifié)", "Une facture", "Un document article"],
            answer: 1,
            explanation: "Le MRP crée des propositions d'approvisionnement : demande d'achat, ordre planifié ou échéance de programme de livraison. Il ne crée ni commande client, ni facture, ni mouvement de stock.",
            concept: "Propositions d'approvisionnement",
          },
          {
            question: "Quelle taille de lot commande exactement la quantité manquante ?",
            options: ["FX", "HB", "EX", "WB"],
            answer: 2,
            explanation: "EX commande au besoin exact (lot pour lot). FX commande un lot fixe, HB remplit jusqu'au stock maximal, WB regroupe les besoins de la semaine.",
            concept: "Tailles de lot",
          },
        ],
      })
      .done(),

    // ───────────── Semaine 4 · Jour 4 ─────────────
    ...day("m6", 4, 4)
      .lesson({
        title: "Processus d'achat spéciaux",
        level: "intermediaire",
        min: 30,
        objective: "Décrire la sous-traitance, la consignation, les prestations de service et le transfert entre divisions.",
        content: `## Pourquoi « spéciaux » ?

Ces processus utilisent les mêmes transactions que le P2P standard, avec un **type de poste** différent dans la commande. Ils reviennent dans tous les projets et tous les entretiens.

## La sous-traitance (type de poste L)

On envoie des **composants** à un fournisseur, qui les transforme et renvoie un produit fini. On paie la **prestation**.

1. Commande **ME21N**, type de poste **L** : le poste est le produit fini ; on saisit les **composants** (ou ils viennent de la nomenclature).
2. Envoi des composants au sous-traitant : **ME2O** ou MIGO, code **541**. Ils restent notre propriété : stock spécial **O**.
3. Réception du produit fini : MIGO **101**. SAP consomme automatiquement les composants : code **543**.
4. Facture du sous-traitant : MIRO, pour la prestation.

La fiche infos-achats est de catégorie **Sous-traitance**. Le produit fini est valorisé au coût des composants plus la prestation.

## La consignation fournisseur (type de poste K)

Le fournisseur dépose sa marchandise chez nous. Elle reste **sa propriété** jusqu'à ce que nous la consommions.

1. Fiche infos-achats de catégorie **Consignation**, avec le prix.
2. Commande, type de poste **K**, **sans prix**.
3. Réception MIGO **101 K** : stock de consignation, **aucune écriture comptable**.
4. Prélèvement : sortie depuis le stock K (**201 K**) ou transfert vers notre stock (**411 K**). La **dette naît à ce moment**.
5. Règlement : **MRKO**. Pas de facture du fournisseur.

## Les prestations de service (type de poste D)

Pour acheter un service détaillé (maintenance, travaux) :

1. Commande, type de poste **D** : on décrit les lignes de service, avec ou sans fiche de prestation.
2. À la place de l'entrée de marchandises : **feuille de saisie des services** (Service Entry Sheet), **ML81N**, à **accepter**.
3. Facture dans MIRO.

Dans S/4HANA, un processus simplifié existe (Lean Services) : un article de type service dans un poste standard, et une feuille de saisie dans Fiori.

## La livraison directe à un tiers (type de poste S)

Le fournisseur livre directement **notre client**. La commande d'achat naît d'une commande client (vente par tiers). Pas de mouvement dans notre stock. Nous y revenons en semaine 7.

## Le transfert entre divisions (type de poste U)

La commande de transfert (type de document **UB**) a une **division fournisseur** à la place du fournisseur.

| Variante | Étapes |
|---|---|
| Sans livraison | Sortie MIGO **351** dans la division émettrice, stock en transit, puis entrée **101** dans la division réceptrice |
| Avec livraison | Livraison **VL10B**, sortie **641**, puis entrée 101 |
| Inter-sociétés | Type **NB**, livraison, sortie **643**, facture inter-sociétés |

## La retenue pour mémoire

| Processus | Type de poste | Stock spécial | Particularité comptable |
|---|---|---|---|
| Sous-traitance | L | O | Consommation des composants à la réception |
| Consignation | K | K | Dette au prélèvement, règlement par MRKO |
| Service | D | | Feuille de saisie à accepter |
| Tiers | S | | Pas de stock chez nous |
| Transfert | U | Stock en transit | Écriture si les prix ou sociétés diffèrent |`,
        keyPoints: [
          "Sous-traitance : poste L, composants envoyés en 541, consommés en 543 à la réception.",
          "Consignation : poste K, pas d'écriture à la réception, dette au prélèvement, règlement MRKO.",
          "Services : poste D, feuille de saisie ML81N au lieu de l'entrée de marchandises.",
          "Transfert entre divisions : poste U, commande UB, codes 351 puis 101.",
          "Le type de poste change le processus, pas les transactions.",
        ],
      })
      .exercise({
        kind: "simulation",
        title: "Choisir le bon processus pour quatre besoins",
        level: "intermediaire",
        min: 30,
        objective: "Associer un besoin métier à un processus d'achat spécial et décrire ses étapes.",
        context: `## Atelier chez Maghreb Électro

1. « Nous envoyons nos boîtiers en tôle chez un peintre industriel, qui nous les rend peints. »
2. « Notre fournisseur de vis veut déposer un stock chez nous. On ne paierait que ce qu'on utilise. »
3. « Une société vient chaque mois faire la maintenance des presses. On paie selon les heures passées. »
4. « L'entrepôt de Casablanca manque souvent de produits que l'usine de Tanger a en stock. »`,
        steps: [
          "Pour chaque besoin, nommez le processus et le type de poste.",
          "Listez les étapes SAP avec transactions et codes mouvement.",
          "Indiquez à quel moment naît la dette envers le fournisseur.",
          "Indiquez les données de base à préparer.",
          "Pour le besoin 4, dites pourquoi une commande de transfert vaut mieux qu'un simple mouvement 301.",
        ],
        deliverable: "Un tableau par besoin : processus, étapes, naissance de la dette, données de base.",
        solution: `## Corrigé

| Besoin | Processus | Étapes | Naissance de la dette | Données de base |
|---|---|---|---|---|
| 1. Peinture | Sous-traitance, poste L | Commande ME21N avec composant « boîtier brut » ; envoi 541 (ME2O) ; réception du boîtier peint 101, consommation 543 ; MIRO | À la réception, pour la prestation | Deux articles (brut et peint), nomenclature ou composants saisis, fiche infos sous-traitance |
| 2. Vis en dépôt | Consignation, poste K | Commande K sans prix ; réception 101 K ; prélèvement 201 K ou 411 K ; règlement MRKO | Au prélèvement | Fiche infos consignation avec prix |
| 3. Maintenance | Service, poste D | Commande D avec lignes de service ; feuille de saisie ML81N et acceptation ; MIRO | À l'acceptation de la feuille de saisie | Fiches de prestation ou conditions de service, centre de coûts |
| 4. Tanger vers Casablanca | Transfert, poste U | Commande UB (ME21N) ; sortie 351 à Tanger ; entrée 101 à Casablanca | Aucune dette : même société | Article étendu aux deux divisions ; détermination spéciale de l'approvisionnement si le MRP doit créer les demandes |

## Pourquoi une commande de transfert ?

- Le **MRP** de Casablanca peut créer la demande de transfert automatiquement et celui de Tanger voit le besoin.
- Le **stock en transit** est visible : on sait ce qui est parti et pas encore arrivé.
- On peut ajouter des **frais de transport** et un **délai**.
- Avec livraison, l'expédition de Tanger prépare et expédie comme pour un client.

Un mouvement 301 est immédiat et sans planification : il convient à deux sites voisins, pas à 340 km de route.

> En atelier, demandez toujours : « À qui appartient la marchandise à chaque instant ? » La réponse désigne le processus.`,
      })
      .quiz({
        title: "Quiz : processus spéciaux",
        level: "intermediaire",
        min: 10,
        objective: "Valider les processus d'achat spéciaux.",
        questions: [
          {
            question: "Dans la consignation fournisseur, quand la dette envers le fournisseur naît-elle ?",
            options: ["À la commande", "À l'entrée de marchandises", "Au prélèvement dans le stock de consignation", "À la réception de la facture"],
            answer: 2,
            explanation: "La marchandise reste la propriété du fournisseur jusqu'au prélèvement. La réception ne crée aucune écriture, et il n'y a pas de facture : le règlement se fait avec MRKO.",
            concept: "Consignation fournisseur",
          },
          {
            question: "Quel code mouvement envoie des composants chez un sous-traitant ?",
            options: ["351", "541", "543", "411"],
            answer: 1,
            explanation: "541 transfère les composants vers le stock chez le sous-traitant. 543 les consomme à la réception du produit fini, 351 est la sortie sur commande de transfert, 411 le transfert de consignation vers le stock propre.",
            concept: "Sous-traitance",
          },
          {
            question: "Quel document remplace l'entrée de marchandises pour une commande de services (type de poste D) ?",
            options: ["La livraison", "La feuille de saisie des services", "La réservation", "L'ordre planifié"],
            answer: 1,
            explanation: "La feuille de saisie des services (ML81N) enregistre les prestations réalisées et doit être acceptée. Les autres documents n'ont pas de rôle dans l'achat de services.",
            concept: "Achats de services",
          },
          {
            question: "Quel type de document standard correspond à une commande de transfert entre divisions d'une même société ?",
            options: ["NB", "FO", "UB", "LP"],
            answer: 2,
            explanation: "UB est la commande de transfert. NB est la commande normale (utilisée aussi en inter-sociétés), FO la commande-cadre, LP le programme de livraison.",
            concept: "Commande de transfert",
          },
        ],
      })
      .done(),

    // ───────────── Semaine 4 · Jour 5 ─────────────
    ...day("m6", 4, 5)
      .lesson({
        title: "Le Procure-to-Pay de bout en bout",
        level: "intermediaire",
        min: 20,
        objective: "Relier toutes les étapes du P2P : documents, tables, écritures et points de paramétrage.",
        content: `## La carte complète

| Étape | Transaction | Document | Table | Écriture | Paramétrage clé |
|---|---|---|---|---|---|
| Besoin | ME51N ou MRP | Demande d'achat | EBAN | Aucune | Type de document, libération |
| Source | ME01, ME11, MEQ1 | Données de base | EORD, EINA, EINE | | Répertoire obligatoire |
| Commande | ME21N | Commande | EKKO, EKPO | Aucune | Type de document, sélection de zones, stratégie de libération |
| Réception | MIGO 101 | Document article | MATDOC | Stock à GR/IR | Codes mouvement, OBYC, tolérances de livraison |
| Facture | MIRO | Facture | RBKP, RSEG | GR/IR à fournisseur | Tolérances OMR6 |
| Paiement | F110 | Pièce de paiement | ACDOCA | Fournisseur à banque | FI |

Le fil rouge : l'**historique de commande** (table EKBE) relie réceptions et factures à chaque poste.

## Les contrôles à chaque étape

- **Commande** : le prix vient-il d'une fiche infos ou d'un contrat ? La commande est-elle libérée ?
- **Réception** : quantité dans la tolérance de sur-livraison ? Bon magasin, bon type de stock ?
- **Facture** : écarts de prix et de quantité dans les tolérances ? Sinon blocage.
- **Clôture** : factures bloquées traitées (MRBR), GR/IR apuré (MR11), période ouverte (MMPV).

## Les indicateurs que suit un directeur achats

| Indicateur | Source |
|---|---|
| Délai entre demande et commande | ME5A, apps analytiques |
| Part des commandes avec contrat ou fiche infos | ME80FN, ME2N |
| Taux de service fournisseur (à temps, complet) | Évaluation des fournisseurs ME61, apps Fiori |
| Taux de factures bloquées | MRBR |
| Solde et ancienneté du GR/IR | MR11, liste MB5S |

## Diagnostic rapide : où chercher ?

| Symptôme | Première vérification |
|---|---|
| Article non commandable pour une division | Vue Achats de l'article pour cette division |
| Fournisseur non utilisable | Rôle FLVN01 pour l'organisation d'achats |
| Prix non proposé | Validité de la condition dans ME13 |
| Commande non réceptionnable | Statut de libération, quantité restante, indicateur Livraison finale |
| Erreur de compte à la réception | OBYC : clé, modificateur, classe de valorisation |
| Période non ouverte | MMPV et OB52 |
| Facture bloquée | Motif de blocage dans MRBR, puis tolérances OMR6 |

## Présenter le P2P en 2 minutes

« Le Procure-to-Pay commence par une demande d'achat, créée par un utilisateur ou par le MRP. L'acheteur la transforme en commande, dont le fournisseur et le prix viennent des données de base. Après approbation, la commande part chez le fournisseur. À la livraison, le magasin saisit l'entrée de marchandises : le stock augmente et un compte d'attente est crédité. La facture du fournisseur est rapprochée de la commande et de la réception : si tout concorde, le compte d'attente est soldé et la dette fournisseur est créée, puis payée par la comptabilité. En cas d'écart au-delà des tolérances, la facture est bloquée au paiement jusqu'à résolution. »

Entraînez-vous à le dire à voix haute, en français puis en anglais.`,
        keyPoints: [
          "P2P : demande, commande, réception, facture, paiement.",
          "Seules la réception et la facture (et le paiement) créent des écritures.",
          "L'historique de commande (EKBE) relie réceptions et factures au poste.",
          "Clôture : MRBR, MR11, MMPV.",
          "Savoir présenter le P2P en 2 minutes est attendu de tout consultant MM.",
        ],
      })
      .exercise({
        kind: "simulation",
        title: "Dérouler un P2P complet avec incident",
        level: "intermediaire",
        min: 45,
        objective: "Réaliser le cycle complet, provoquer un blocage de facture et le résoudre.",
        context: `## Scénario

Atlas Distribution commande **100 pièces** d'un nouvel article à **80 MAD** chez Électro Fournitures.

- Le fournisseur livre **100 pièces**.
- Il facture **100 pièces à 92 MAD** : il invoque une hausse du cuivre.
- L'acheteur n'a pas accepté cette hausse.

Si vous n'avez pas de système, écrivez pour chaque étape la transaction, les valeurs saisies et le résultat attendu.`,
        steps: [
          "Créez l'article (HAWA, prix moyen pondéré) et la fiche infos-achats à 80 MAD.",
          "Créez la demande d'achat puis la commande par référence.",
          "Réceptionnez les 100 pièces dans MIGO. Notez l'écriture.",
          "Saisissez la facture dans MIRO : 100 pièces, 9 200 MAD hors taxes. Corrigez le montant du poste pour obtenir un solde nul. Enregistrez.",
          "Affichez la facture : relevez le motif de blocage. Affichez la pièce comptable et le prix moyen de l'article.",
          "Décrivez deux façons de résoudre l'incident : le fournisseur a raison, ou le fournisseur a tort.",
          "Appliquez la seconde : saisissez l'avoir (ou crédit ultérieur) de 1 200 MAD puis libérez la facture dans MRBR.",
        ],
        deliverable: "La liste des documents créés, les écritures de la réception et de la facture, et la procédure de résolution choisie.",
        solution: `## Écritures

**Réception, 100 × 80**

| Compte | Débit | Crédit |
|---|---|---|
| Stock (BSX) | 8 000 | |
| GR/IR (WRX) | | 8 000 |

**Facture, 100 × 92, hors TVA**

| Compte | Débit | Crédit |
|---|---|---|
| GR/IR (WRX) | 8 000 | |
| Stock (écart de prix, article au prix moyen) | 1 200 | |
| Fournisseur | | 9 200 |

La facture est comptabilisée avec le **motif de blocage P (prix)**. Le prix moyen de l'article passe de 80 à **92 MAD**, car l'écart a été imputé au stock (les 100 pièces sont encore en stock).

## Résolution

**Si le fournisseur a raison** (hausse acceptée) : l'acheteur met à jour la commande et la fiche infos-achats à 92, puis un responsable libère la facture dans MRBR (ou la libération automatique la lève si le prix de commande a été corrigé).

**Si le fournisseur a tort** : on lui demande un avoir de 1 200 MAD hors taxes.

1. MIRO, opération **Crédit ultérieur** (baisse de prix sans quantité), référence à la commande, 100 pièces, 1 200 MAD.
2. Écriture : débit fournisseur 1 200, crédit stock 1 200. Le prix moyen revient à 80.
3. MRBR : libération manuelle de la facture initiale, puisque le litige est soldé par l'avoir.

## Ce que montre cet exercice

- Un écart de prix sur un article au prix moyen **modifie la valeur du stock**. Bloquer la facture ne bloque pas cette écriture.
- Le blocage protège le **paiement**, pas la comptabilisation.
- Le bon traitement dépend d'une **décision métier** de l'acheteur.

> Vous venez de dérouler tout le périmètre MM de ce parcours. Si une étape vous a posé problème, ajoutez la notion à vos révisions avant de passer à SD.`,
        tips: ["Gardez les numéros de documents de ce scénario : ils vous serviront d'exemple en entretien pour décrire un cas réel de bout en bout."],
      })
      .quiz({
        title: "Quiz bilan MM",
        level: "intermediaire",
        min: 15,
        objective: "Vérifier la maîtrise d'ensemble du cycle Procure-to-Pay.",
        questions: [
          {
            question: "Dans quel ordre se déroule le P2P standard ?",
            options: ["Commande, demande d'achat, facture, réception", "Demande d'achat, commande, réception, facture", "Demande d'achat, réception, commande, facture", "Commande, facture, demande d'achat, réception"],
            answer: 1,
            explanation: "Le besoin (demande d'achat) précède la commande, puis vient la réception, puis la facture et le paiement. Les autres ordres ne correspondent pas au processus standard.",
            concept: "Cycles P2P et O2C",
          },
          {
            question: "Quelle table relie les réceptions et les factures à un poste de commande ?",
            options: ["EKKO", "EKBE", "EBAN", "MARC"],
            answer: 1,
            explanation: "EKBE contient l'historique de commande. EKKO contient les en-têtes de commande, EBAN les demandes d'achat, MARC les données article par division.",
            concept: "Tables des documents d'achat",
          },
          {
            question: "Un utilisateur reçoit « Périodes comptables non ouvertes » dans MIGO. Que vérifiez-vous ?",
            options: ["OBYC", "MMPV et OB52", "OMR6", "ME01"],
            answer: 1,
            explanation: "La période logistique se gère avec MMPV et les périodes comptables avec OB52. OBYC concerne les comptes, OMR6 les tolérances de facture, ME01 le répertoire des sources.",
            concept: "Périodes comptables et logistiques",
          },
          {
            question: "Une facture est saisie à un prix supérieur à la commande, pour un article au prix moyen pondéré dont tout le stock est encore présent. Où va l'écart ?",
            options: ["En compte d'écart de prix", "Dans la valeur du stock", "Sur le compte GR/IR, qui reste non soldé", "Nulle part, la facture est refusée"],
            answer: 1,
            explanation: "Au prix moyen pondéré, l'écart est imputé au stock tant que la quantité est en stock, et le prix moyen est recalculé. Le compte d'écart de prix sert au prix standard. Le GR/IR est soldé à hauteur de la réception.",
            concept: "Prix standard et prix moyen pondéré",
          },
          {
            question: "Que faut-il pour que le MRP crée des demandes d'achat avec une source déjà affectée ?",
            options: ["Un groupe d'acheteurs dans la fiche article", "Un répertoire des sources avec l'indicateur MRP, ou un quota", "Une stratégie de libération", "Un contrôle de facture basé sur l'EM"],
            answer: 1,
            explanation: "L'indicateur MRP du répertoire des sources (ou un quota) permet l'affectation automatique de la source. Le groupe d'acheteurs, la libération et le contrôle de facture n'interviennent pas dans la détermination de la source.",
            concept: "Détermination de la source",
          },
        ],
      })
      .done(),
  ],
  useCases: [
    {
      id: "m6-uc1",
      moduleId: "m6",
      title: "Un compte GR/IR de 12 millions jamais apuré",
      client: "Groupe industriel, clôture annuelle",
      situation: "Les auditeurs relèvent un solde GR/IR de 12 millions, avec des postes de plus de trois ans. Personne ne sait ce qu'il contient.",
      challenge: "Expliquer et apurer le solde avant la clôture, sans fausser le résultat.",
      approach: [
        "Extraire les postes ouverts par ancienneté et par cas : reçu non facturé, facturé non reçu.",
        "Faire confirmer par les acheteurs les commandes réellement soldées.",
        "Passer MR11 par lots, avec validation de la finance sur l'impact au résultat.",
        "Mettre en place une revue mensuelle du GR/IR et l'indicateur Livraison finale systématique.",
      ],
      outcome: "Solde ramené à 1,5 million de postes récents et justifiés. Revue mensuelle instaurée.",
      lesson: "Le GR/IR est le thermomètre du P2P. Un solde ancien révèle des commandes non soldées et des réceptions ou factures manquantes.",
    },
    {
      id: "m6-uc2",
      moduleId: "m6",
      title: "Supprimer les factures papier d'un fournisseur régulier",
      client: "Distributeur, 600 factures par mois d'un même fournisseur",
      situation: "La comptabilité ressaisit chaque mois des centaines de factures identiques aux réceptions.",
      challenge: "Réduire la charge sans perdre le contrôle.",
      approach: [
        "Proposer l'autofacturation (ERS) : SAP crée la facture à partir de la réception.",
        "Vérifier les conditions : contrôle de facture basé sur l'EM, prix fiables, accord du fournisseur, conformité fiscale locale.",
        "Activer ERS chez le fournisseur et dans la fiche infos-achats, planifier MRRL.",
        "Démarrer sur un fournisseur pilote pendant deux mois.",
      ],
      outcome: "600 saisies manuelles supprimées, aucun écart de prix puisque la facture reprend la commande.",
      lesson: "ERS ne fonctionne que si les prix de commande sont justes. La qualité des données de base précède l'automatisation.",
    },
  ],
  glossary: [
    { term: "Contrôle logistique des factures (LIV)", definition: "Composante de MM qui vérifie les factures fournisseurs par rapport à la commande et à la réception (MIRO).", moduleId: "m6" },
    { term: "Rapprochement à trois (three-way match)", definition: "Comparaison de la commande, de l'entrée de marchandises et de la facture.", moduleId: "m6" },
    { term: "Compte GR/IR", definition: "Compte d'attente crédité à la réception et débité à la facture ; il se solde quand les deux concordent.", moduleId: "m6" },
    { term: "Clé de tolérance", definition: "Clé (PP, DQ, ST, BD) définissant les écarts acceptés entre facture, commande et réception.", moduleId: "m6" },
    { term: "Blocage au paiement", definition: "Statut d'une facture comptabilisée avec écart : elle ne peut pas être payée tant qu'elle n'est pas libérée.", moduleId: "m6" },
    { term: "ERS (autofacturation)", definition: "Evaluated Receipt Settlement : création automatique de la facture à partir de l'entrée de marchandises.", moduleId: "m6" },
    { term: "MRP", definition: "Calcul des besoins : compare besoins et ressources et génère des propositions d'approvisionnement.", moduleId: "m6" },
    { term: "Point de commande", definition: "Niveau de stock sous lequel un réapprovisionnement est déclenché.", moduleId: "m6" },
    { term: "Sous-traitance", definition: "Processus où l'on fournit des composants à un fournisseur qui livre un produit transformé.", moduleId: "m6" },
    { term: "Consignation fournisseur", definition: "Stock du fournisseur déposé chez le client, payé seulement lors de son prélèvement.", moduleId: "m6" },
    { term: "Feuille de saisie des services", definition: "Document qui enregistre les prestations réalisées pour une commande de services.", moduleId: "m6" },
    { term: "Procure-to-Pay (P2P)", definition: "Cycle d'achat complet, de la demande d'achat au paiement du fournisseur.", moduleId: "m6" },
  ],
  faq: [
    { q: "Pourquoi MIRO fait-elle partie de MM et non de FI ?", a: "Parce qu'elle contrôle la facture par rapport à la commande et à la réception, qui sont des objets MM. FI propose une saisie directe de facture (FB60) pour les factures sans commande.", moduleId: "m6" },
    { q: "Peut-on saisir une facture avant la réception ?", a: "Oui, si le contrôle de facture basé sur l'EM n'est pas coché. La facture sera alors bloquée pour écart de quantité jusqu'à la réception. Avec ce contrôle, la saisie avant réception est impossible.", moduleId: "m6" },
    { q: "Le consultant MM doit-il connaître F110 ?", a: "Il doit savoir que le programme de paiement règle les factures non bloquées selon les conditions de paiement. Son paramétrage appartient au consultant FI.", moduleId: "m6" },
  ],
};
