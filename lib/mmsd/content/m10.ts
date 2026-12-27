import type { ModuleContent } from "../types";
import { day } from "./h";

const BASE = "/academy/sap-mm-sd";

export const m10: ModuleContent = {
  moduleId: "m10",
  activities: [
    // ───────────── Semaine 7 · Jour 3 ─────────────
    ...day("m10", 7, 3)
      .lesson({
        title: "Là où MM, SD et FI se rencontrent",
        level: "avance",
        min: 35,
        objective: "Décrire les points d'intégration entre MM, SD et FI, la vente par tiers et le transfert de stock avec livraison.",
        content: `## Pourquoi l'intégration fait la valeur d'un consultant

Un consultant qui ne connaît que son module règle des écrans. Celui qui comprend les liens règle des **processus**. Les incidents les plus difficiles, et les questions d'entretien les plus discriminantes, sont aux frontières.

## La carte des intégrations

| Événement | Module | Écriture | Détermination |
|---|---|---|---|
| Entrée de marchandises | MM | Stock à GR/IR | OBYC : BSX, WRX |
| Facture fournisseur | MM | GR/IR à fournisseur | Compte collectif du fournisseur |
| Sortie pour consommation | MM | Charge à stock | OBYC : GBB VBR |
| Sortie de marchandises client | SD puis MM | Coût des ventes à stock | OBYC : GBB VAX |
| Facture client | SD | Client à produits | VKOA |
| Paiements | FI | Banque, fournisseur, client | FI |

Remarquez la ligne centrale : la sortie de marchandises d'une **livraison SD** est un **mouvement MM** dont les comptes viennent d'**OBYC**. Les trois modules en une seule opération.

## Les données partagées

- La **fiche article** : mêmes stock et valorisation pour MM et SD.
- Le **Business Partner** : un partenaire peut être client et fournisseur.
- La **division** : approvisionnée par MM, livrée par SD.
- **MD04** : les commandes client (SD) sont des besoins, les commandes d'achat (MM) des ressources.

## La vente par tiers (Third-Party)

Le client commande chez nous ; **notre fournisseur livre directement le client**. Nous ne touchons pas la marchandise.

| Étape | Document | Détail |
|---|---|---|
| 1 | Commande client | Type de poste **TAS** (groupe de types de poste **BANS** dans l'article), type d'échéance **CS** |
| 2 | Demande d'achat automatique | Créée à la sauvegarde, type de poste **S**, type d'imputation **X** ou **1**, adresse de livraison = le client |
| 3 | Commande d'achat | ME21N ou ME57, depuis la demande |
| 4 | Le fournisseur livre le client | Pas de livraison ni de stock chez nous. Une EM statistique est possible |
| 5 | Facture fournisseur | MIRO |
| 6 | Facture client | VF01, **selon la commande** ; en standard pour la quantité de la **facture fournisseur** |

Dans le flux de documents de la commande client, on voit la commande d'achat. Un changement de quantité ou de date dans la commande client se répercute sur la demande d'achat.

Variante : l'**achat sur commande individuelle** (type de poste **TAB**, groupe BANC) : le fournisseur nous livre, la marchandise entre en **stock sur commande client** (stock spécial E), puis nous livrons le client.

## Le transfert de stock avec livraison

Entre deux divisions éloignées, on combine MM et SD :

| Étape | Transaction | Détail |
|---|---|---|
| 1 | Commande de transfert | ME21N, type **UB**, type de poste **U**, division fournisseur |
| 2 | Livraison de réapprovisionnement | **VL10B**, type de livraison **NL** |
| 3 | Sortie de marchandises | VL02N, mouvement **641** : stock en transit de la division réceptrice |
| 4 | Entrée de marchandises | MIGO **101** sur la commande de transfert |

Paramétrage (SPRO, Achats, Commande d'achat, **Paramétrer la commande de transfert de stock**) :

- affecter à chaque division un **numéro de client** (la division réceptrice est le « client ») et un **domaine commercial** (la division émettrice « vend ») ;
- affecter le **type de livraison** NL et la règle de contrôle au couple type de commande UB et division émettrice ;
- autoriser le type de commande pour le couple de divisions (une étape ou deux).

**Entre deux sociétés** : type de commande **NB**, livraison **NLCC**, mouvement **643**, puis **facture inter-sociétés** (IV) côté vendeur et facture fournisseur côté acheteur. Le prix de cession vient d'une condition de prix d'achat.

## Les autres points de contact

- **Fabrication à la commande** (type de poste TAK) : la commande client déclenche un ordre de fabrication ; stock E.
- **Retour fournisseur** après retour client.
- **Consignation client** : nos marchandises chez le client (stock W), avec quatre flux : mise en dépôt (KB), prélèvement (KE), reprise (KA), retour (KR).
- **Clôture** : la finance attend de la logistique un GR/IR apuré, des factures transférées, des stocks comptés.`,
        keyPoints: [
          "La sortie de marchandises d'une livraison SD est un mouvement MM dont les comptes viennent d'OBYC (GBB VAX).",
          "Vente par tiers : poste TAS, échéance CS, demande d'achat automatique, facturation selon la commande.",
          "Transfert avec livraison : commande UB, livraison NL (VL10B), mouvement 641, entrée 101.",
          "Inter-sociétés : commande NB, livraison NLCC, mouvement 643, facture inter-sociétés.",
          "OBYC pour MM, VKOA pour SD : les deux ponts vers FI.",
        ],
      })
      .exercise({
        kind: "simulation",
        title: "Concevoir une vente par tiers et un transfert entre sites",
        level: "avance",
        min: 45,
        objective: "Décrire deux processus intégrés avec leurs documents, écritures et paramétrages.",
        context: `## Deux besoins de Maghreb Électro

**Besoin 1.** « Pour les transformateurs, trop lourds, nous ne voulons pas de stock. Quand un client en commande un, notre fournisseur espagnol le livre directement sur le chantier du client. Nous facturons le client et le fournisseur nous facture. »

Exemple : un transformateur vendu 180 000 MAD, acheté 140 000 MAD.

**Besoin 2.** « L'entrepôt de Casablanca se réapprovisionne chaque semaine auprès de l'usine de Tanger. Le quai de Tanger doit préparer ces envois comme pour un client, avec un bon de livraison. »`,
        steps: [
          "Besoin 1 : nommez le processus, le type de poste, le type d'échéance et le réglage à faire dans la fiche article.",
          "Besoin 1 : listez les documents dans l'ordre, côté SD et côté MM.",
          "Besoin 1 : donnez les écritures comptables et la marge. Y a-t-il un mouvement de stock ?",
          "Besoin 1 : expliquez quand la facture client peut être créée, en standard.",
          "Besoin 2 : nommez le processus, les documents, les transactions et les codes mouvement.",
          "Besoin 2 : listez les éléments de paramétrage et de données de base nécessaires.",
          "Besoin 2 : y a-t-il une écriture comptable ? À quelle condition ?",
        ],
        deliverable: "Deux fiches de conception : flux, écritures, paramétrage.",
        solution: `## Besoin 1 : vente par tiers

- Fiche article du transformateur, vue Ventes 2 : groupe de types de poste **BANS**. Détermination : OR + BANS = **TAS**. Échéance : TAS donne **CS**.
- Si certains transformateurs sont parfois stockés, on laisse NORM et le vendeur change à la main le type de poste en TAS.

| Ordre | Document | Module |
|---|---|---|
| 1 | Commande client, poste TAS | SD |
| 2 | Demande d'achat automatique, type de poste S, adresse du chantier | MM |
| 3 | Commande d'achat au fournisseur espagnol | MM |
| 4 | Livraison directe au chantier ; EM statistique facultative (MIGO) | MM |
| 5 | Facture fournisseur (MIRO) | MM |
| 6 | Facture client (VF01) | SD |

**Écritures**

| Événement | Débit | Crédit |
|---|---|---|
| Facture fournisseur | Achats / coût des ventes 140 000 (plus TVA) | Fournisseur |
| Facture client | Client | Ventes 180 000 (plus TVA) |

Avec une EM statistique, on passe par le GR/IR : charge à GR/IR à la réception, GR/IR à fournisseur à la facture.

Aucun mouvement de stock : la marchandise n'entre jamais chez nous. Marge : 180 000 − 140 000 = **40 000 MAD**. Dans la commande client, le coût (VPRS) est repris de la commande d'achat.

**Moment de la facture client** : le type de poste TAS a la pertinence pour la facturation **F** : facturation selon la commande, pour la quantité de la **facture fournisseur**. La facture client n'est donc possible qu'après MIRO. On peut choisir la pertinence B (quantité commandée) pour facturer sans attendre, par exemple après preuve de livraison.

## Besoin 2 : transfert avec livraison

| Étape | Transaction | Mouvement |
|---|---|---|
| Commande de transfert UB (manuelle ou issue du MRP de Casablanca) | ME21N | |
| Livraison de réapprovisionnement à Tanger | VL10B, type NL | |
| Prélèvement puis sortie de marchandises | VL02N | **641** : stock en transit |
| Entrée à Casablanca | MIGO, référence commande | **101** depuis le stock en transit |

**Paramétrage et données**

- Un **numéro de client** (BP) représentant la division de Casablanca, affecté à cette division.
- Un **domaine commercial** affecté à la division de Tanger ; l'article doit avoir ses vues Ventes pour ce domaine, avec groupe de chargement et de transport.
- Type de livraison **NL** et règle de contrôle de disponibilité affectés au type UB pour la division de Tanger.
- Autorisation du type UB entre les deux divisions.
- Détermination du poste d'expédition pour Tanger.
- Fiche article : clé d'approvisionnement spécial (transfert depuis Tanger) dans la vue MRP 2 de Casablanca, pour que le MRP crée les demandes de transfert.

**Écriture** : les deux divisions sont dans la même société. Il n'y a d'écriture que si les **prix de valorisation diffèrent** entre Tanger et Casablanca : l'écart passe en compte d'écart (clé AUM). La propriété du stock passe à Casablanca dès la sortie 641.

> Les deux flux font travailler ensemble un acheteur et un vendeur, ou un quai et un magasin. En atelier, réunissez les deux équipes : c'est là que les malentendus apparaissent.`,
        tips: ["Pour tout processus intégré, dessinez deux colonnes, SD et MM, et placez les documents dans l'ordre. Le dessin vaut mieux qu'un long texte."],
      })
      .quiz({
        title: "Quiz : intégration MM, SD, FI",
        level: "avance",
        min: 10,
        objective: "Valider les processus intégrés.",
        questions: [
          {
            question: "Quel type de poste de commande client déclenche une vente par tiers ?",
            options: ["TAN", "TAS", "TANN", "TAD"],
            answer: 1,
            explanation: "TAS est le poste de vente par tiers : il crée automatiquement une demande d'achat. TAN est le poste standard, TANN le poste gratuit, TAD un poste de service.",
            concept: "Vente par tiers",
          },
          {
            question: "D'où viennent les comptes de l'écriture de sortie de marchandises d'une livraison client ?",
            options: ["De VKOA", "D'OBYC (clé GBB, modificateur VAX)", "Du schéma de calcul", "De la fiche client"],
            answer: 1,
            explanation: "La sortie de marchandises est un mouvement de stock : ses comptes viennent d'OBYC. VKOA sert à la facture, le schéma de calcul fournit les clés de compte de la facture, la fiche client le compte collectif.",
            concept: "Intégration MM-SD-FI",
          },
          {
            question: "Quel code mouvement correspond à la sortie de marchandises d'une commande de transfert avec livraison, dans une même société ?",
            options: ["351", "601", "641", "643"],
            answer: 2,
            explanation: "641 est la sortie vers le stock en transit avec livraison. 351 est la sortie sans livraison, 601 la sortie pour un client, 643 la sortie en inter-sociétés.",
            concept: "Commande de transfert",
          },
          {
            question: "Dans une vente par tiers standard, y a-t-il un mouvement dans notre stock ?",
            options: ["Oui, une entrée puis une sortie", "Oui, une sortie seulement", "Non, le fournisseur livre directement le client", "Oui, en stock de consignation"],
            answer: 2,
            explanation: "Le fournisseur livre directement le client ; la marchandise ne passe pas par notre stock. C'est l'achat sur commande individuelle (TAB) qui fait entrer la marchandise en stock sur commande client.",
            concept: "Vente par tiers",
          },
        ],
      })
      .done(),

    // ───────────── Semaine 7 · Jour 4 ─────────────
    ...day("m10", 7, 4)
      .lesson({
        title: "Tables, transports et analyse d'incidents",
        level: "intermediaire",
        min: 30,
        objective: "Utiliser les outils techniques du consultant fonctionnel : tables, ordres de transport, autorisations, analyse d'erreurs.",
        content: `## Les tables à connaître

| Domaine | Tables |
|---|---|
| Structure | T001 sociétés, T001W divisions, T001L magasins, T024E organisations d'achats, TVKO organisations commerciales, TVTA domaines commerciaux |
| Article | MARA général, MAKT textes, MARC division, MARD magasin, MBEW valorisation, MVKE ventes |
| Partenaires | BUT000 BP, LFA1 / LFB1 / LFM1 fournisseur, KNA1 / KNB1 / KNVV / KNVP client |
| Achats | EBAN demandes, EKKO / EKPO commandes, EKET échéances, EKBE historique, EINA / EINE fiches infos, EORD répertoire des sources |
| Stocks | MATDOC documents article, MARD stock |
| Factures fournisseurs | RBKP / RSEG |
| Ventes | VBAK / VBAP / VBEP commande, VBPA partenaires, VBKD données commerciales, VBFA flux |
| Livraison | LIKP / LIPS |
| Facturation | VBRK / VBRP |
| Conditions | KONH / KONP fiches, PRCD_ELEMENTS valeurs des documents |
| Comptabilité | ACDOCA, BKPF en-têtes de pièces |

**SE16N** affiche une table ; **SE16H** ajoute regroupements et jointures simples ; **SE11** montre la structure d'une table. **SQVI** construit une requête rapide sur deux ou trois tables (par exemple VBAK et VBAP).

## Les ordres de transport

Tout paramétrage est enregistré dans un **ordre de transport**.

| Type | Contenu |
|---|---|
| Ordre **customizing** | Paramétrage dépendant du mandant (la quasi-totalité de SPRO) |
| Ordre **workbench** | Objets indépendants du mandant : programmes, tables, certaines générations |

Un ordre contient des **tâches**, une par personne. Cycle de vie :

1. Création à la première sauvegarde (ou dans **SE10** / **SE09**).
2. **Libération** de la tâche, puis de l'ordre, par le consultant, dans SE10.
3. **Import** en QAS puis en PRD par l'équipe technique (Basis, STMS), souvent via un outil de gestion des changements (ChaRM, Cloud ALM).

Règles de terrain :

- Un ordre par **sujet**, avec un texte clair : « MM : type de commande ZNB, ticket 1234 ».
- **Respecter l'ordre** des imports : un ordre qui dépend d'un autre doit passer après.
- **Tester en QAS** avant la production.
- Certains objets **ne se transportent pas** : tranches de numéros, classification de la stratégie de libération, données de base, fiches de condition. Ils se recréent ou se chargent dans chaque système.
- **SCU3** ou l'historique des modifications d'une table permet de savoir qui a changé un paramétrage.

## Les autorisations

Quand un utilisateur reçoit « Vous n'avez pas l'autorisation... », il lance **SU53** juste après : l'écran montre l'**objet d'autorisation** et la **valeur** manquants. Le consultant transmet cette capture à l'équipe sécurité, qui adapte le **rôle** (PFCG). Le consultant fonctionnel ne modifie pas les rôles, mais il définit, par poste de travail, les transactions et les niveaux de structure nécessaires.

## Analyser un incident

Méthode en six étapes :

1. **Reproduire** en système de test, avec les mêmes données.
2. **Lire le message** en entier : double-clic pour le texte long ; noter la classe et le numéro (par exemple M7 021).
3. **Remonter aux données de base** : article, partenaire, conditions, au bon niveau de structure.
4. **Utiliser l'analyse intégrée** : analyse des conditions, journal d'incomplétude, analyse de détermination des comptes, simulation OBYC, flux de documents.
5. **Vérifier le paramétrage** concerné.
6. **Chercher une note SAP** (SAP for Me) si le standard semble en cause, puis demander l'aide d'un développeur pour un **débogage** ou l'analyse d'un **dump** (**ST22**).

Autres outils : **SM37** jobs en arrière-plan, **SLG1** journal d'application, **SM12** verrous, **SM13** mises à jour en erreur.

## Standard, paramétrage, spécifique

| Niveau | Exemple | Qui |
|---|---|---|
| Standard utilisé tel quel | Commande NB | |
| Paramétrage | Type ZNB, stratégie de libération | Consultant fonctionnel |
| Extension | Champ supplémentaire, contrôle à la sauvegarde (BAdI, user-exit), formulaire, rapport | Développeur, sur spécification du consultant |

Les extensions se regroupent sous le sigle **RICEFW** : Reports, Interfaces, Conversions, Enhancements, Forms, Workflows. Un bon consultant cherche d'abord le standard, puis le paramétrage, et seulement ensuite le spécifique.`,
        keyPoints: [
          "Connaître les tables de base : MARA, EKKO, EKPO, MATDOC, VBAK, VBAP, LIKP, VBRK.",
          "Ordre customizing pour le paramétrage ; libération dans SE10 ; import par l'équipe technique.",
          "Tranches de numéros, classification et données de base ne se transportent pas.",
          "SU53 pour une autorisation manquante ; ST22 pour un dump.",
          "Méthode d'analyse : reproduire, lire le message, données de base, analyse intégrée, paramétrage, note SAP.",
        ],
      })
      .exercise({
        title: "Écrire une requête et préparer un transport",
        level: "intermediaire",
        min: 35,
        objective: "Répondre à des questions métier avec des tables et organiser ses ordres de transport.",
        context: `## Partie 1 : questions du métier

Le directeur d'Atlas Distribution demande :

1. « Quelles commandes d'achat de plus de 50 000 MAD ont été créées ce mois-ci, et par quel acheteur ? »
2. « Quels articles n'ont pas de vue Ventes pour le canal 10 ? »
3. « Quelles commandes client de Bati Sud ne sont pas encore livrées ? »

## Partie 2 : votre paramétrage de la semaine

Vous avez créé : le type de commande d'achat ZNB et sa tranche de numéros ; la stratégie de libération avec sa classification ; le type de commande client ZOR ; le type de condition ZPRO avec sa table et son schéma ; des fiches de condition de test ; le poste d'expédition Z171.`,
        steps: [
          "Question 1 : indiquez la table, les zones de sélection et la zone qui donne l'acheteur.",
          "Question 2 : indiquez les deux tables à comparer et la méthode.",
          "Question 3 : indiquez la transaction standard qui répond sans passer par les tables, et la table de statut si l'on veut une requête.",
          "Partie 2 : répartissez votre paramétrage en ordres de transport cohérents, avec un texte pour chacun.",
          "Listez ce qui ne sera pas transporté et devra être refait à la main dans chaque système.",
          "Donnez l'ordre d'import et justifiez-le.",
        ],
        deliverable: "Trois fiches de requête et un plan de transport.",
        solution: `## Partie 1

**Question 1.** Table **EKKO** : société (BUKRS), date du document (BEDAT) dans le mois, catégorie de document F (commande). La valeur n'est pas dans l'en-tête : il faut sommer la valeur nette (NETWR) des postes dans **EKPO**. Le groupe d'acheteurs est EKKO-EKGRP, le créateur EKKO-ERNAM. Plus simple : la liste **ME2N** avec la variante de présentation adaptée, ou l'app Fiori de suivi des commandes d'achat.

**Question 2.** **MARA** (tous les articles, filtrés par type) comparée à **MVKE** (organisation commerciale VKORG, canal VTWEG = 10). Les articles de MARA absents de MVKE pour ce canal n'ont pas de vue Ventes. Méthode : deux extractions SE16N comparées dans un tableur, ou une requête SQVI.

**Question 3.** Standard : **VA05** avec le donneur d'ordre et l'option « commandes ouvertes », ou **V.15** pour les reliquats, ou **VL10A** pour ce qui est à livrer. Par table : VBAK (KUNNR = Bati Sud) et le statut de livraison, qui se trouve dans VBAK et VBAP dans S/4HANA (zones LFSTK, LFSTA ; anciennement tables VBUK et VBUP).

> Réflexe : avant d'écrire une requête, cherchez la liste standard. Elle existe presque toujours et elle respecte les autorisations.

## Partie 2

| Ordre | Contenu | Texte |
|---|---|---|
| 1 | Type de commande ZNB, sélection de zones ZNBF | MM : type de commande ZNB frais généraux |
| 2 | Stratégie de libération : groupe, codes, stratégies | MM : stratégie de libération commandes |
| 3 | Type de commande ZOR, détermination des types de poste, contrôle de copie | SD : type de commande ZOR |
| 4 | Table de conditions, séquence d'accès, type ZPRO, schéma ZVAA01, détermination | SD : tarification, promotion ZPRO |
| 5 | Poste d'expédition Z171, condition Z1, déterminations | SD : poste d'expédition Express |

La table de conditions générée est un objet **workbench** : elle part dans un ordre workbench séparé, à importer **avant** l'ordre 4.

**Non transporté, à refaire dans chaque système**

- Tranches de numéros (ZNB, ZOR).
- Caractéristiques, classe et **classification** des stratégies de libération (CT04, CL02, CL24N).
- Fiches de condition (VK11) : ce sont des données de base.
- Données de base de test : clients, articles.

**Ordre d'import** : structure d'abord (poste d'expédition, ordre 5), puis objets workbench, puis les objets qui en dépendent (4), puis les types de documents (1, 3), puis la libération (2). Règle générale : un objet doit exister avant celui qui le référence.

> Tenez à jour un tableau des transports : numéro, contenu, dépendances, statut DEV, QAS, PRD. C'est un livrable attendu en projet.`,
      })
      .quiz({
        title: "Quiz : outils du consultant",
        level: "intermediaire",
        min: 10,
        objective: "Valider les outils techniques de base.",
        questions: [
          {
            question: "Un utilisateur reçoit un message d'autorisation manquante. Quelle transaction lance-t-il juste après pour identifier l'objet manquant ?",
            options: ["SU3", "SU53", "ST22", "SE10"],
            answer: 1,
            explanation: "SU53 affiche le dernier contrôle d'autorisation en échec. SU3 gère les paramètres personnels, ST22 les dumps, SE10 les ordres de transport.",
            concept: "Autorisations (SU53)",
          },
          {
            question: "Lequel de ces éléments n'est normalement PAS transporté ?",
            options: ["Un type de document d'achat", "Une tranche de numéros", "Un schéma de calcul", "Un type de poste de vente"],
            answer: 1,
            explanation: "Les tranches de numéros se gèrent dans chaque système pour ne pas écraser les compteurs. Les types de documents, schémas de calcul et types de poste sont du paramétrage transportable.",
            concept: "Tranches de numéros",
          },
          {
            question: "Dans quelle transaction un consultant libère-t-il ses ordres de transport ?",
            options: ["SE10", "SE16N", "SM37", "SPRO"],
            answer: 0,
            explanation: "SE10 (ou SE09) gère et libère les ordres. SE16N affiche les tables, SM37 les jobs, SPRO sert à paramétrer.",
            concept: "Ordre de transport customizing",
          },
          {
            question: "Que désigne le sigle RICEFW ?",
            options: ["Les étapes de la méthode SAP Activate", "Les types d'objets de développement spécifique", "Les modules logistiques de SAP", "Les statuts d'un ordre de transport"],
            answer: 1,
            explanation: "RICEFW : Reports, Interfaces, Conversions, Enhancements, Forms, Workflows. Ce sont les catégories de développements spécifiques d'un projet.",
            concept: "RICEFW et spécifiques",
          },
        ],
      })
      .done(),

    // ───────────── Semaine 7 · Jour 5 ─────────────
    ...day("m10", 7, 5)
      .lesson({
        title: "Méthode projet et posture de consultant",
        level: "intermediaire",
        min: 30,
        objective: "Décrire les phases d'un projet SAP Activate, les livrables du consultant fonctionnel et les bonnes pratiques de posture.",
        content: `## SAP Activate

**SAP Activate** est la méthode de projet de SAP pour S/4HANA. Six phases :

| Phase | But | Ce que fait le consultant MM ou SD |
|---|---|---|
| **Discover** | Le client découvre la solution | Démonstrations, périmètre |
| **Prepare** | Lancer le projet | Planning, équipe, accès, préparation des ateliers |
| **Explore** | Valider le périmètre par le **fit-to-standard** | Animer les ateliers, lister les écarts, valider la structure |
| **Realize** | Construire et tester | Paramétrer par itérations, spécifier les développements, tester, préparer la reprise de données |
| **Deploy** | Démarrer | Recette finale, formation, bascule (cutover), go-live |
| **Run** | Exploiter | Support renforcé (hypercare), puis maintenance |

## L'atelier fit-to-standard

Le principe : **montrer le standard d'abord**, puis demander ce qui manque. On ne part plus d'une page blanche.

Déroulé type d'un atelier :

1. Rappeler le processus et son périmètre.
2. **Démontrer** le processus standard dans le système, avec des données proches du client.
3. Recueillir les réactions : ce qui convient (**fit**), ce qui ne convient pas (**gap**).
4. Pour chaque écart : est-ce un besoin réel ou une habitude ? Paramétrage, changement d'organisation ou développement ?
5. Noter les **décisions**, les **actions** et les **questions ouvertes**. Envoyer le compte rendu sous 48 heures.

Questions utiles : « Pourquoi faites-vous ainsi aujourd'hui ? » « Que se passerait-il si vous suiviez le standard ? » « Combien de fois par mois ce cas arrive-t-il ? »

## Les livrables du consultant fonctionnel

| Livrable | Contenu |
|---|---|
| Compte rendu d'atelier | Décisions, écarts, actions |
| Dossier de conception (blueprint) | Structure, processus cibles, règles de gestion |
| Liste des écarts | Description, solution, charge, priorité |
| Document de paramétrage | Chemin SPRO, valeurs, ordres de transport |
| **Spécification fonctionnelle** | Pour chaque développement : besoin, règles, écrans, tables, cas de test |
| Cahier de tests | Scénarios, données, résultats attendus |
| Plan de reprise de données | Objets, sources, règles de transformation, séquence |
| Supports de formation | Modes opératoires par rôle |
| Plan de bascule | Tâches ordonnées du week-end de démarrage |

## Les tests

| Niveau | Qui | Objet |
|---|---|---|
| Test unitaire | Consultant | Un paramétrage, une transaction |
| Test d'intégration (SIT) | Consultants, tous modules | Un processus de bout en bout, P2P ou O2C, avec FI |
| Recette utilisateur (UAT) | Utilisateurs clés | Les scénarios métier réels |
| Test de non-régression | Équipe | Après une correction ou une mise à jour |

## La reprise de données

Ordre logique : structure, puis données de base (articles, partenaires, conditions, fiches infos), puis données transactionnelles ouvertes (commandes en cours, stocks, postes non soldés). Outil S/4HANA : **Migration Cockpit** (app Migrer vos données). Les **stocks initiaux** entrent par le mouvement 561.

## La bascule et le démarrage

Le **cutover** est la séquence minutée du démarrage : gel de l'ancien système, imports, tranches de numéros, chargement des données, contrôles, ouverture aux utilisateurs. Puis l'**hypercare** : deux à six semaines de support renforcé, avec suivi quotidien des incidents.

## La posture

- **Écouter avant de proposer.** Reformuler le besoin avec les mots du client.
- **Parler métier.** « Vous ne paierez plus deux fois la même facture » plutôt que « on active le contrôle des doublons ».
- **Dire ce qu'on ne sait pas.** « Je vérifie et je vous réponds demain » vaut mieux qu'une réponse fausse.
- **Écrire.** Une décision non écrite n'existe pas.
- **Proposer des options chiffrées**, avec une recommandation.
- **Défendre le standard**, sans dogmatisme : chaque spécifique se paie à chaque mise à jour.
- **Tester soi-même** avant de livrer.
- **Transmettre** : former les utilisateurs clés, documenter.

## Phrases utiles en anglais

- « Let's start with a fit-to-standard and capture the gaps. »
- « Is this a legal requirement or a business preference? »
- « This is controlled by customizing, no development is needed. »
- « I will raise this as a gap and come back with options. »
- « Can we validate this scenario in UAT with the key users? »`,
        keyPoints: [
          "SAP Activate : Discover, Prepare, Explore, Realize, Deploy, Run.",
          "Fit-to-standard : montrer le standard, puis qualifier les écarts.",
          "Livrables : conception, liste des écarts, paramétrage, spécifications, tests, reprise, bascule.",
          "Tests : unitaire, intégration, recette utilisateur, non-régression.",
          "Posture : écouter, parler métier, écrire les décisions, défendre le standard.",
        ],
      })
      .exercise({
        kind: "simulation",
        title: "Qualifier trois écarts et rédiger une spécification",
        level: "intermediaire",
        min: 45,
        objective: "Décider du traitement de trois demandes client et rédiger la trame d'une spécification fonctionnelle.",
        context: `## Fin de l'atelier fit-to-standard chez Atlas Distribution

Trois demandes restent ouvertes :

**Demande A.** « Nos acheteurs veulent voir le nom du demandeur sur la commande imprimée. »

**Demande B.** « Quand un vendeur saisit une commande avec une marge inférieure à 8 %, je veux que la commande soit bloquée et que le directeur commercial la valide. »

**Demande C.** « Nous voulons que les numéros de commande client commencent par l'année et le code de l'agence, par exemple 2026-CAS-00123. »`,
        steps: [
          "Pour chaque demande, classez-la : standard, paramétrage, développement, ou à refuser.",
          "Posez pour chacune une question de qualification au client.",
          "Proposez une solution, avec une option plus simple si elle existe.",
          "Pour la demande B, rédigez la trame d'une spécification fonctionnelle : contexte, règle de gestion, déclencheur, traitement, autorisations, cas de test.",
          "Estimez pour chaque demande l'effort relatif : faible, moyen, fort.",
        ],
        deliverable: "Un tableau de qualification des trois demandes et une spécification d'une page pour la demande B.",
        solution: `## Qualification

| Demande | Classement | Question au client | Solution | Effort |
|---|---|---|---|---|
| A. Demandeur sur la commande | Développement léger (formulaire) | « Le demandeur est-il toujours saisi dans le poste ? » | Rendre le champ Demandeur obligatoire (paramétrage), puis l'ajouter au formulaire de commande (F de RICEFW) | Faible |
| B. Blocage sous 8 % de marge | Paramétrage si possible, sinon développement | « Combien de commandes par mois sont concernées ? Que se passe-t-il aujourd'hui ? » | Voir la spécification ci-dessous | Moyen |
| C. Numéro avec année et agence | À déconseiller | « À quoi sert ce format : rechercher, trier, communiquer au client ? » | Une tranche de numéros par type de commande ; l'agence et l'année sont déjà des champs triables et imprimables. Si le client y tient pour l'impression : afficher un numéro composé sur le formulaire | Fort si l'on force le numéro ; faible avec l'alternative |

Pour C : un numéro « parlant » exige un développement dans la numérotation, complique les interfaces et n'apporte rien que les champs standard ne donnent. C'est l'exemple type du besoin à challenger.

## Spécification fonctionnelle, demande B

**1. Contexte.** La direction commerciale veut contrôler les ventes à faible marge. Aujourd'hui, aucun contrôle : les écarts sont découverts en fin de mois.

**2. Règle de gestion.** Pour les commandes de types OR et ZOR, si la marge d'un poste (valeur nette moins coût VPRS, divisée par la valeur nette) est inférieure à 8 %, la commande doit être bloquée à la livraison jusqu'à validation.

**3. Options étudiées.**

- Option 1, paramétrage : limite inférieure sur le prix net ou prix minimal (condition PMIN). Empêche le prix bas mais ne permet pas de validation.
- Option 2, extension : à la sauvegarde de la commande, calcul de la marge par poste ; si un poste est sous le seuil, pose automatique d'un **blocage de livraison** dédié (motif « Marge à valider »). **Recommandée.**

**4. Déclencheur.** Sauvegarde de la commande, création et modification (VA01, VA02, apps Fiori équivalentes).

**5. Traitement.** Lecture du sous-total de marge du schéma de calcul ; comparaison au seuil, stocké dans une table de paramètres par organisation commerciale ; pose ou retrait du blocage d'en-tête ; message d'information au vendeur.

**6. Validation.** Le directeur commercial lève le blocage dans VA02 ou depuis une liste des commandes bloquées. Seul son rôle a l'autorisation sur ce motif de blocage.

**7. Hors périmètre.** Postes gratuits, retours, avoirs.

**8. Cas de test.**

| Cas | Attendu |
|---|---|
| Marge 12 % | Pas de blocage |
| Marge 6 % | Blocage posé, message affiché |
| Marge 6 %, puis prix relevé à 10 % | Blocage retiré |
| Poste gratuit TANN | Ignoré |
| Vendeur tente de lever le blocage | Refus d'autorisation |

> Remarquez la structure : contexte, règle, options, recommandation, tests. Le développeur doit pouvoir travailler sans vous rappeler.`,
        tips: ["Devant chaque demande, posez la question « combien de fois par mois ? ». Elle élimine la moitié des écarts."],
      })
      .quiz({
        title: "Quiz : méthode projet",
        level: "intermediaire",
        min: 10,
        objective: "Valider les phases SAP Activate et les livrables.",
        questions: [
          {
            question: "Dans quelle phase SAP Activate se déroulent les ateliers fit-to-standard ?",
            options: ["Prepare", "Explore", "Realize", "Deploy"],
            answer: 1,
            explanation: "Les ateliers fit-to-standard ont lieu en phase Explore. Prepare lance le projet, Realize construit et teste, Deploy démarre la production.",
            concept: "SAP Activate",
          },
          {
            question: "Quel test est réalisé par les utilisateurs clés sur leurs scénarios métier ?",
            options: ["Le test unitaire", "Le test d'intégration", "La recette utilisateur (UAT)", "Le test de performance"],
            answer: 2,
            explanation: "L'UAT est la recette par les utilisateurs clés. Le test unitaire est fait par le consultant, le test d'intégration par l'équipe projet sur des processus complets.",
            concept: "Niveaux de test",
          },
          {
            question: "Quel document le consultant fonctionnel rédige-t-il pour un développeur ?",
            options: ["Le plan de bascule", "La spécification fonctionnelle", "Le compte rendu d'atelier", "Le support de formation"],
            answer: 1,
            explanation: "La spécification fonctionnelle décrit le besoin, les règles et les cas de test d'un développement. Les autres documents ont d'autres destinataires.",
            concept: "Spécification fonctionnelle",
          },
          {
            question: "Comment charge-t-on les stocks initiaux lors d'un démarrage ?",
            options: ["Par le mouvement 101", "Par le mouvement 561", "Par le mouvement 601", "Par une facture MIRO"],
            answer: 1,
            explanation: "561 est le mouvement de reprise de stock initial. 101 suppose une commande d'achat, 601 est une sortie pour livraison client, MIRO saisit des factures.",
            concept: "Codes mouvement",
          },
        ],
      })
      .done(),

    // ───────────── Semaine 8 · Jour 1 ─────────────
    ...day("m10", 8, 1)
      .lesson({
        title: "Fiche de révision MM",
        level: "intermediaire",
        min: 25,
        objective: "Revoir en une fiche l'essentiel de MM : structure, données, documents, paramétrage, écritures.",
        content: `## Structure

Mandant, société, division, magasin ; organisation d'achats, groupe d'acheteurs. Division dans une seule société. Organisation d'achats centrale : non affectée à une société.

## Données de base

| Donnée | Transaction | Points clés |
|---|---|---|
| Article | MM01 | Vues par niveau ; type d'article ; classe de valorisation ; code prix S ou V |
| Fournisseur | BP | FLVN00 société, FLVN01 organisation d'achats ; compte collectif |
| Fiche infos-achats | ME11 | Prix, délai, tolérances par article et fournisseur |
| Répertoire des sources | ME01 | Fournisseurs autorisés, fixe, bloqué, indicateur MRP |
| Quotas | MEQ1 | Répartition en pourcentage |

## Documents

| Étape | Transaction | Table | Écriture |
|---|---|---|---|
| Demande d'achat | ME51N | EBAN | Aucune |
| Commande | ME21N | EKKO, EKPO | Aucune |
| Entrée de marchandises | MIGO 101 | MATDOC | Stock (BSX) à GR/IR (WRX) |
| Facture | MIRO | RBKP, RSEG | GR/IR à fournisseur |

## Codes mouvement

101 EM sur commande ; 122 retour fournisseur ; 201 sortie centre de coûts ; 261 sortie ordre ; 301 et 311 transferts ; 321 qualité vers libre ; 351 et 641 transfert sur commande ; 501 entrée sans commande ; 541 et 543 sous-traitance ; 551 rebut ; 561 stock initial ; 601 livraison client ; 701 et 702 inventaire.

## Paramétrage

| Sujet | Où |
|---|---|
| Structure | OX10, OX09, OX08, OX18, OX17 |
| Types d'article | OMS2 |
| Types de document d'achat | SPRO, Achats, Commande d'achat |
| Stratégie de libération | CT04, CL02, classe 032, CEKKO |
| Codes mouvement | OMJJ |
| Comptes | OBYC : BSX, WRX, GBB, PRD |
| Tolérances de facture | OMR6 : PP, DQ, ST, BD |

## Processus spéciaux

| Processus | Type de poste | Signe distinctif |
|---|---|---|
| Sous-traitance | L | 541, 543, stock O |
| Consignation | K | Dette au prélèvement, MRKO |
| Services | D | Feuille de saisie ML81N |
| Tiers | S | Pas de stock |
| Transfert | U | UB, 351 ou 641 |

## Dix questions d'entretien MM

1. Décrivez le P2P et ses écritures.
2. Qu'est-ce que le compte GR/IR ?
3. Différence entre prix standard et prix moyen pondéré ?
4. Comment fonctionne la détermination des comptes ?
5. Expliquez la stratégie de libération.
6. Fiche infos-achats, répertoire des sources, quota : rôles et ordre de détermination.
7. Que contrôle le type d'article ?
8. Pourquoi une facture est-elle bloquée et comment la libérer ?
9. Décrivez la sous-traitance.
10. Quelles différences entre ECC et S/4HANA en MM ?

Répondez à chacune à voix haute, en deux minutes, avant de passer au quiz.`,
        keyPoints: [
          "P2P : ME51N, ME21N, MIGO, MIRO ; écritures à la réception et à la facture.",
          "OBYC : BSX, WRX, GBB, PRD.",
          "Tolérances OMR6, libération MRBR, apurement MR11.",
          "Stratégie de libération : classe 032, CEKKO.",
          "Processus spéciaux : types de poste L, K, D, S, U.",
        ],
      })
      .quiz({
        title: "Quiz de révision MM",
        level: "intermediaire",
        min: 20,
        objective: "Contrôler l'ensemble des connaissances MM.",
        questions: [
          {
            question: "Quelle transaction crée une fiche infos-achats ?",
            options: ["ME01", "ME11", "ME21N", "MEQ1"],
            answer: 1,
            explanation: "ME11 crée la fiche infos-achats. ME01 gère le répertoire des sources, ME21N crée une commande, MEQ1 gère les quotas.",
            concept: "Fiche infos-achats",
          },
          {
            question: "Une organisation d'achats peut-elle être affectée à plusieurs divisions ?",
            options: ["Non, une seule", "Oui", "Seulement si elles sont dans la même ville", "Seulement avec un développement"],
            answer: 1,
            explanation: "Une organisation d'achats peut acheter pour plusieurs divisions, y compris de sociétés différentes si elle n'est affectée à aucune société.",
            concept: "Organisation d'achats centrale",
          },
          {
            question: "Quel code mouvement sert à la reprise de stock initial ?",
            options: ["101", "501", "561", "701"],
            answer: 2,
            explanation: "561 charge le stock initial. 101 est une entrée sur commande, 501 une entrée sans commande, 701 un écart d'inventaire positif.",
            concept: "Codes mouvement",
          },
          {
            question: "Quelle clé d'opération OBYC correspond au compte d'attente GR/IR ?",
            options: ["BSX", "WRX", "GBB", "KBS"],
            answer: 1,
            explanation: "WRX est le compte GR/IR. BSX est le stock, GBB la contrepartie de stock, KBS l'imputation des achats avec type d'imputation.",
            concept: "Clés d'opération OBYC",
          },
          {
            question: "Quel réglage impose qu'une facture ne soit saisie que pour des quantités réceptionnées ?",
            options: ["Le répertoire des sources obligatoire", "Le contrôle de facture basé sur l'EM", "La stratégie de libération", "L'autofacturation"],
            answer: 1,
            explanation: "Le contrôle de facture basé sur l'entrée de marchandises rattache chaque facture à une réception. Les autres réglages concernent les sources, l'approbation ou la création automatique des factures.",
            concept: "Contrôle logistique des factures",
          },
          {
            question: "Quel type d'article standard correspond à une matière première ?",
            options: ["FERT", "HALB", "ROH", "HAWA"],
            answer: 2,
            explanation: "ROH est la matière première. FERT est le produit fini, HALB le semi-fini, HAWA la marchandise de négoce.",
            concept: "Types d'article",
          },
          {
            question: "Qu'est-ce qui distingue une commande d'un contrat-cadre ?",
            options: ["Le contrat n'a pas de fournisseur", "Le contrat n'a pas de date de livraison et se consomme par des appels", "Le contrat crée une écriture comptable", "Le contrat ne peut pas avoir de prix"],
            answer: 1,
            explanation: "Le contrat fixe quantités ou valeurs et prix sur une période ; les livraisons sont demandées par des commandes d'appel. Il a un fournisseur et des prix, et ne génère aucune écriture.",
            concept: "Contrat centralisé",
          },
          {
            question: "Dans la sous-traitance, que se passe-t-il à la réception du produit fini ?",
            options: ["Les composants sont renvoyés", "Les composants sont consommés automatiquement (543)", "Le fournisseur est payé", "Rien d'autre que l'entrée en stock"],
            answer: 1,
            explanation: "L'entrée 101 du produit fini déclenche la consommation des composants mis à disposition, par le mouvement 543. Le paiement suit la facture.",
            concept: "Sous-traitance",
          },
        ],
      })
      .done(),

    // ───────────── Semaine 8 · Jour 2 ─────────────
    ...day("m10", 8, 2)
      .lesson({
        title: "Fiche de révision SD",
        level: "intermediaire",
        min: 25,
        objective: "Revoir en une fiche l'essentiel de SD : structure, données, documents, déterminations, écritures.",
        content: `## Structure

Organisation commerciale (une seule société), canal de distribution, secteur d'activité ; ensemble : domaine commercial. Poste d'expédition affecté à la division. Agence commerciale et groupe de vendeurs facultatifs.

## Données de base

| Donnée | Transaction | Points clés |
|---|---|---|
| Client | BP | FLCU00 société, FLCU01 domaine commercial ; quatre partenaires |
| Article | MM01 | Vues Ventes 1, 2 et générales ; groupes de types de poste, de chargement, de transport |
| Conditions | VK11 | Prix, remises, taxes, par clé et période |
| Info client-article | VD51 | Référence de l'article chez le client |

## Documents

| Étape | Transaction | Table | Écriture |
|---|---|---|---|
| Commande | VA01 | VBAK, VBAP, VBEP | Aucune |
| Livraison | VL01N | LIKP, LIPS | Aucune |
| Sortie de marchandises | VL02N | MATDOC, 601 | Coût des ventes à stock |
| Facture | VF01 | VBRK, VBRP | Client à produits et TVA |

## Les déterminations à réciter

| Résultat | Critères |
|---|---|
| Type de poste | Type de document + groupe de types de poste + utilisation + type du poste supérieur |
| Type d'échéance | Type de poste + type de MRP |
| Schéma de calcul | Domaine commercial + schéma de document + schéma client |
| Poste d'expédition | Condition d'expédition + groupe de chargement + division |
| Itinéraire | Zone de départ + condition d'expédition + groupe de transport + zone du réceptionnaire |
| Magasin de prélèvement | Poste d'expédition + division + condition de stockage |
| Compte de produits | Plan comptable + organisation commerciale + groupes d'imputation client et article + clé de compte |
| Division de livraison | Info client-article, puis client, puis article |

## Technique des conditions

Table de conditions, séquence d'accès, type de condition, schéma de calcul, fiche de condition. Transactions V/03, V/07, V/06, V/08, OVKK, VK11.

## Paramétrage

| Sujet | T-code |
|---|---|
| Types de documents de vente, de poste, d'échéance | VOV8, VOV7, VOV6 |
| Déterminations | VOV4, VOV5 |
| Contrôle de copie | VTAA, VTLA, VTFL, VTFA |
| Incomplétude | OVA2, OVA0 |
| Disponibilité | OVZ9 |
| Livraison | 0VLK, 0VLP, OVL2 |
| Facturation | VOFA, VKOA |
| Crédit | OVA8 |

## Réclamations

Retour : RE, livraison LR, 651, avoir. Avoir : CR puis G2. Note de débit : DR puis L2. Annulation : VF11.

## Dix questions d'entretien SD

1. Décrivez l'O2C et ses écritures.
2. Expliquez la technique des conditions.
3. Comment le schéma de calcul est-il déterminé ?
4. Comment le type de poste est-il déterminé ? Et le type d'échéance ?
5. Qu'est-ce que le contrôle de copie ?
6. Comment fonctionne le contrôle de disponibilité ?
7. Comment le poste d'expédition est-il déterminé ?
8. Expliquez la détermination des comptes de produits.
9. Décrivez la vente par tiers.
10. Quelles différences entre ECC et S/4HANA en SD ?

Répondez à chacune à voix haute, en deux minutes, avant de passer au quiz.`,
        keyPoints: [
          "O2C : VA01, VL01N, sortie de marchandises, VF01.",
          "Huit déterminations à savoir réciter.",
          "Technique des conditions : V/03, V/07, V/06, V/08, OVKK.",
          "VOV8, VOV7, VOV6 et les contrôles de copie.",
          "VKOA pour les comptes de produits.",
        ],
      })
      .quiz({
        title: "Quiz de révision SD",
        level: "intermediaire",
        min: 20,
        objective: "Contrôler l'ensemble des connaissances SD.",
        questions: [
          {
            question: "Quelle transaction paramètre les types de documents de vente ?",
            options: ["VOV7", "VOV8", "VOFA", "0VLK"],
            answer: 1,
            explanation: "VOV8 paramètre les types de documents de vente. VOV7 les types de poste, VOFA les types de facture, 0VLK les types de livraison.",
            concept: "Type de document de vente",
          },
          {
            question: "Un vendeur ne trouve pas de prix dans sa commande. Quel est le premier outil de diagnostic ?",
            options: ["Le flux de documents", "L'analyse des conditions", "SU53", "MD04"],
            answer: 1,
            explanation: "L'analyse des conditions, dans l'onglet Conditions, montre chaque accès et la raison de l'échec. Le flux de documents montre la chaîne des documents, SU53 les autorisations, MD04 les besoins.",
            concept: "Technique des conditions",
          },
          {
            question: "Quels critères déterminent l'itinéraire ?",
            options: ["Condition d'expédition, groupe de chargement, division", "Zone de départ, condition d'expédition, groupe de transport, zone de transport du réceptionnaire", "Type de commande et type de poste", "Client et article"],
            answer: 1,
            explanation: "L'itinéraire combine la zone de départ du poste d'expédition, la condition d'expédition, le groupe de transport et la zone de transport du réceptionnaire. La première proposition décrit la détermination du poste d'expédition.",
            concept: "Détermination de l'itinéraire",
          },
          {
            question: "Quel partenaire reçoit la facture ?",
            options: ["Le donneur d'ordre", "Le réceptionnaire", "Le destinataire de la facture", "Le payeur"],
            answer: 2,
            explanation: "Le destinataire de la facture (bill-to) reçoit le document. Le payeur est celui qui règle, et dont le compte est débité ; ce peut être un autre partenaire.",
            concept: "Fonctions partenaires",
          },
          {
            question: "Quelle transaction paramètre le contrôle de copie d'une livraison vers une facture ?",
            options: ["VTAA", "VTLA", "VTFL", "VTAF"],
            answer: 2,
            explanation: "VTFL règle la copie livraison vers facture. VTAA : vente vers vente ; VTLA : vente vers livraison ; VTAF : facture vers vente.",
            concept: "Contrôle de copie",
          },
          {
            question: "Quel type d'échéance standard correspond à un poste planifié par le MRP et livrable ?",
            options: ["CN", "CP", "CS", "DN"],
            answer: 1,
            explanation: "CP transfère les besoins et permet la livraison. CN est sans planification, CS sert à la vente par tiers, DN aux retours.",
            concept: "Type d'échéance",
          },
          {
            question: "Où se trouve le schéma client utilisé pour déterminer le schéma de calcul ?",
            options: ["Dans le type de commande", "Dans la fiche client, données de vente, onglet Commandes", "Dans la fiche article", "Dans le poste d'expédition"],
            answer: 1,
            explanation: "Le schéma client est un champ des données de vente du client. Le type de commande porte le schéma de document, l'autre critère de la détermination.",
            concept: "Détermination du schéma de calcul",
          },
          {
            question: "Plusieurs livraisons d'un même client donnent deux factures au lieu d'une. Quelle est la cause la plus probable ?",
            options: ["Les articles sont différents", "Une donnée d'en-tête diffère : payeur, conditions de paiement, incoterms ou date de facturation", "Le stock est insuffisant", "Le client est bloqué pour crédit"],
            answer: 1,
            explanation: "SAP scinde les factures quand des données d'en-tête diffèrent. Des articles différents peuvent figurer sur une même facture. Le stock et le crédit n'influencent pas le regroupement.",
            concept: "Regroupement et scission des factures",
          },
        ],
      })
      .done(),

    // ───────────── Semaine 8 · Jour 3 ─────────────
    ...day("m10", 8, 3)
      .lesson({
        title: "Comment aborder un cas de conception",
        level: "avance",
        min: 15,
        objective: "Appliquer une méthode en cinq temps pour traiter un cas client complet.",
        content: `## Une méthode en cinq temps

Face à un cas client, en projet comme en entretien, suivez toujours le même ordre.

1. **Comprendre l'entreprise.** Que vend-elle, à qui, depuis où ? Combien de sociétés, de sites ? Quelles contraintes légales ?
2. **Poser la structure.** Sociétés, divisions, magasins, organisations d'achats, domaines commerciaux, postes d'expédition. Justifiez chaque objet ; visez le minimum.
3. **Décrire les processus cibles.** P2P et O2C standards, puis les variantes : transferts, tiers, sous-traitance, retours. Un tableau par processus : étape, document, transaction.
4. **Lister les données de base et le paramétrage.** Types d'article, groupements de partenaires, types de documents, tarification, libération, déterminations, comptes.
5. **Anticiper l'intégration et le démarrage.** Écritures, points de contrôle, reprise de données, tests, risques.

## Les pièges classiques

- Multiplier les objets de structure pour des besoins de statistiques.
- Créer des types de documents Z sans différence de processus.
- Oublier ce qui ne se transporte pas.
- Décrire des transactions sans expliquer le **pourquoi** métier.
- Ne pas chiffrer : volumes, nombre de combinaisons, charge de maintenance.

## Comment vous serez évalué

| Critère | Ce qu'on attend |
|---|---|
| Justesse | Les objets et transactions sont corrects |
| Simplicité | La solution la plus simple qui répond au besoin |
| Justification | Chaque choix est expliqué par une raison métier |
| Intégration | Les liens MM, SD et FI sont identifiés |
| Communication | Le client comprendrait votre présentation |

Le cas final de ce parcours suit exactement ces cinq temps, en six phases. Rédigez vos réponses avant de lire les corrigés : c'est l'effort de formulation qui fait progresser.`,
        keyPoints: [
          "Cinq temps : entreprise, structure, processus, données et paramétrage, intégration et démarrage.",
          "Viser la structure la plus simple et justifier chaque objet.",
          "Toujours expliquer le pourquoi métier, pas seulement la transaction.",
          "Chiffrer : volumes, combinaisons, charge de maintenance.",
          "Rédiger sa réponse avant de lire le corrigé.",
        ],
      })
      .cas({
        title: "Cas final, phases 1 à 3 : structure, données de base et P2P",
        level: "avance",
        min: 90,
        objective: "Concevoir la structure organisationnelle, les données de base et le processus d'achat du groupe Zellij Distribution.",
        href: `${BASE}/cas-final`,
        content: `Ouvrez le **cas final Zellij Distribution** et traitez les trois premières phases :

1. **Structure organisationnelle** : sociétés, divisions, magasins, organisations d'achats, domaines commerciaux, postes d'expédition.
2. **Données de base** : types d'article, vues, Business Partners, conditions, sources.
3. **Procure-to-Pay** : types de documents, libération, réception, valorisation, factures, processus spéciaux.

Rédigez vos livrables dans la zone « Mon travail » de chaque phase, cochez les tâches, puis comparez avec le corrigé. Comptez environ 30 minutes par phase.

> Si vous avez un système d'entraînement, réalisez au moins une partie du paramétrage : la structure et un type de commande.`,
        tasks: [
          "Phase 1 rédigée et comparée au corrigé.",
          "Phase 2 rédigée et comparée au corrigé.",
          "Phase 3 rédigée et comparée au corrigé.",
          "Écarts entre ma réponse et le corrigé notés dans mes notions à revoir.",
        ],
      })
      .done(),

    // ───────────── Semaine 8 · Jour 4 ─────────────
    ...day("m10", 8, 4)
      .cas({
        title: "Cas final, phases 4 à 6 : O2C, intégration, démarrage et soutenance",
        level: "avance",
        min: 90,
        objective: "Concevoir le processus de vente, les flux intégrés et le plan de démarrage, puis présenter la solution.",
        href: `${BASE}/cas-final`,
        content: `Poursuivez le **cas final Zellij Distribution** :

4. **Order-to-Cash** : types de documents, tarification, expédition, facturation, crédit.
5. **Intégration** : transferts entre sites, vente par tiers, détermination des comptes.
6. **Tests, reprise de données, bascule et soutenance**.

Terminez les phases précédentes si nécessaire. Puis **présentez votre solution à voix haute en dix minutes**, comme devant un comité de pilotage : structure, P2P, O2C, points d'attention.`,
        tasks: [
          "Phase 4 rédigée et comparée au corrigé.",
          "Phase 5 rédigée et comparée au corrigé.",
          "Phase 6 rédigée et comparée au corrigé.",
          "Soutenance de dix minutes réalisée à voix haute et chronométrée.",
          "Trois points à améliorer notés après la soutenance.",
        ],
      })
      .lesson({
        title: "Présenter une solution à un comité de pilotage",
        level: "intermediaire",
        min: 15,
        objective: "Structurer une présentation de dix minutes et répondre aux questions difficiles.",
        content: `## La trame en huit diapositives

| N° | Titre | Contenu |
|---|---|---|
| 1 | Le besoin | Les trois objectifs du client, avec ses mots |
| 2 | La structure | Un schéma, pas un tableau |
| 3 | Les achats | Le P2P cible en cinq étapes, les contrôles |
| 4 | Les ventes | L'O2C cible en cinq étapes, la tarification |
| 5 | Les flux entre sites | Transferts, tiers |
| 6 | Les écarts | Ce que le standard ne couvre pas, et la solution |
| 7 | Le démarrage | Tests, reprise, bascule, risques |
| 8 | Les décisions attendues | Ce que vous demandez au comité |

## Les règles

- **Commencez par la conclusion** : « Nous recommandons une structure à deux sociétés et trois divisions, entièrement standard, avec deux écarts. »
- **Une idée par diapositive.**
- **Pas de codes de transaction** devant une direction. Parlez de processus, de contrôles, de bénéfices.
- **Chiffrez** : « de 420 à 80 factures bloquées ».
- **Terminez par une demande** : une décision, un arbitrage, une ressource.

## Les questions difficiles

| Question | Bonne réponse |
|---|---|
| « Pourquoi ne pas reproduire notre fonctionnement actuel ? » | « Parce que chaque écart au standard se paie à chaque mise à jour. Voici les deux cas où nous le recommandons quand même, et pourquoi. » |
| « Combien cela coûte-t-il ? » | Donnez une fourchette et ses hypothèses, ou dites quand vous aurez le chiffre |
| « Et si cela ne marche pas au démarrage ? » | Présentez les tests, les répétitions de bascule et le plan de retour arrière |
| Une question dont vous ignorez la réponse | « Je n'ai pas la réponse aujourd'hui. Je vous la donne jeudi. » Et tenez la date |

## En entretien d'embauche

Le cas final est votre meilleur support. Préparez un récit de trois minutes : le contexte, votre rôle, deux décisions de conception et leurs raisons, un incident et sa résolution. Dites « j'ai conçu », « j'ai testé », « j'ai recommandé » : des verbes d'action.`,
        keyPoints: [
          "Huit diapositives : besoin, structure, achats, ventes, flux, écarts, démarrage, décisions.",
          "Commencer par la conclusion et finir par une demande.",
          "Parler processus et bénéfices, pas transactions.",
          "Admettre ce qu'on ne sait pas et s'engager sur une date.",
          "Utiliser le cas final comme récit d'entretien.",
        ],
      })
      .done(),

    // ───────────── Semaine 8 · Jour 5 ─────────────
    ...day("m10", 8, 5)
      .quiz({
        title: "Examen blanc MM et SD",
        level: "avance",
        min: 35,
        objective: "Se tester sur l'ensemble du parcours dans les conditions d'un examen.",
        questions: [
          {
            question: "Quel objet de structure représente l'entité juridique ?",
            options: ["La division", "La société", "L'organisation commerciale", "Le mandant"],
            answer: 1,
            explanation: "La société publie le bilan. La division est un site, l'organisation commerciale une entité de vente, le mandant le niveau du groupe.",
            concept: "Niveaux de structure MM",
          },
          {
            question: "Un domaine commercial est la combinaison de :",
            options: ["Société, division, magasin", "Organisation commerciale, canal de distribution, secteur d'activité", "Organisation d'achats, groupe d'acheteurs, division", "Poste d'expédition, itinéraire, zone de transport"],
            answer: 1,
            explanation: "Organisation commerciale, canal et secteur d'activité forment le domaine commercial. Les autres combinaisons mélangent des objets d'autres domaines.",
            concept: "Domaine commercial",
          },
          {
            question: "Dans S/4HANA, quelle transaction crée clients et fournisseurs ?",
            options: ["XD01 et XK01", "BP", "VD01", "MK01"],
            answer: 1,
            explanation: "Le Business Partner est le point d'entrée unique. Les anciennes transactions redirigent vers BP.",
            concept: "Business Partner dans S/4HANA",
          },
          {
            question: "À quel niveau est gérée la classe de valorisation d'un article ?",
            options: ["Mandant", "Périmètre de valorisation (division)", "Organisation commerciale", "Magasin"],
            answer: 1,
            explanation: "La vue Comptabilité est gérée par périmètre de valorisation, en général la division. Le magasin ne porte aucune donnée de valorisation.",
            concept: "Vue Comptabilité et valorisation",
          },
          {
            question: "Une entrée de marchandises pour un poste avec type d'imputation K débite :",
            options: ["Le compte de stock", "Un compte de charge imputé au centre de coûts", "Le compte fournisseur", "Le compte GR/IR"],
            answer: 1,
            explanation: "Avec le type d'imputation K, l'achat est consommé directement : la charge est débitée et le GR/IR crédité. Le stock n'est pas mouvementé.",
            concept: "Type d'imputation",
          },
          {
            question: "Quelle clé de tolérance gère l'écart de quantité à la facture ?",
            options: ["PP", "DQ", "BD", "ST"],
            answer: 1,
            explanation: "DQ contrôle le dépassement de quantité. PP contrôle le prix, BD les petits écarts, ST la date.",
            concept: "Clés de tolérance OMR6",
          },
          {
            question: "Quelle structure de communication sert à la libération des demandes d'achat ?",
            options: ["CEKKO", "CEBAN", "KOMK", "VBAK"],
            answer: 1,
            explanation: "CEBAN sert aux demandes d'achat, CEKKO aux commandes et contrats. KOMK est une structure de tarification, VBAK une table de ventes.",
            concept: "Structures CEKKO et CEBAN",
          },
          {
            question: "Dans la consignation fournisseur, quelle transaction règle la dette ?",
            options: ["MIRO", "MRKO", "MRRL", "MR11"],
            answer: 1,
            explanation: "MRKO règle les prélèvements de consignation. MIRO saisit les factures classiques, MRRL fait l'autofacturation, MR11 apure le GR/IR.",
            concept: "Consignation fournisseur",
          },
          {
            question: "Le type de poste d'une commande client est déterminé par :",
            options: ["Type de document, groupe de types de poste, utilisation, type du poste supérieur", "Type de poste et type de MRP", "Client et article", "Domaine commercial et schéma client"],
            answer: 0,
            explanation: "C'est la détermination VOV4. Type de poste et type de MRP donnent le type d'échéance ; domaine commercial et schéma client participent au schéma de calcul.",
            concept: "Détermination du type de poste",
          },
          {
            question: "Dans un schéma de calcul, une condition marquée Obligatoire et non trouvée entraîne :",
            options: ["Le calcul avec une valeur zéro, sans message", "Un document incomplet pour la tarification", "La suppression du poste", "Un blocage crédit"],
            answer: 1,
            explanation: "Une condition obligatoire manquante rend le document incomplet : il ne peut pas être facturé tant que le prix manque. Le poste n'est pas supprimé et le crédit n'est pas concerné.",
            concept: "Colonnes du schéma de calcul",
          },
          {
            question: "Quel événement comptabilise le coût des ventes ?",
            options: ["La commande client", "La création de la livraison", "La sortie de marchandises", "La facture"],
            answer: 2,
            explanation: "La sortie de marchandises débite le coût des ventes et crédite le stock. La facture comptabilise le chiffre d'affaires.",
            concept: "Écritures de la sortie de marchandises",
          },
          {
            question: "Une facture client reste sans pièce comptable à cause d'un groupe d'imputation manquant. Quelle transaction de paramétrage est concernée ?",
            options: ["OBYC", "VKOA", "OMR6", "OVKK"],
            answer: 1,
            explanation: "VKOA affecte les comptes de produits selon les groupes d'imputation et la clé de compte. OBYC concerne les mouvements de stock, OMR6 les tolérances de facture fournisseur, OVKK le schéma de calcul.",
            concept: "Détermination des comptes de produits (VKOA)",
          },
          {
            question: "Quel type de livraison standard sert au transfert de stock avec livraison dans une même société ?",
            options: ["LF", "LR", "NL", "NLCC"],
            answer: 2,
            explanation: "NL est la livraison de réapprovisionnement intra-société. LF est la livraison client, LR la livraison de retour, NLCC le transfert inter-sociétés.",
            concept: "Commande de transfert",
          },
          {
            question: "Dans quelle phase SAP Activate le paramétrage est-il réalisé et testé ?",
            options: ["Explore", "Realize", "Deploy", "Run"],
            answer: 1,
            explanation: "Realize est la phase de construction et de tests. Explore valide le périmètre, Deploy prépare et réalise le démarrage, Run est l'exploitation.",
            concept: "SAP Activate",
          },
          {
            question: "Quelle table S/4HANA contient les documents article ?",
            options: ["MKPF", "MATDOC", "EKBE", "LIPS"],
            answer: 1,
            explanation: "MATDOC est la table des documents article dans S/4HANA. MKPF était l'en-tête dans ECC, EKBE est l'historique de commande, LIPS les postes de livraison.",
            concept: "Tables S/4HANA (MATDOC, ACDOCA)",
          },
        ],
      })
      .lesson({
        title: "Certification et entretiens : la suite du parcours",
        level: "intermediaire",
        min: 20,
        objective: "Connaître les certifications visées, préparer un entretien et organiser la suite de son apprentissage.",
        content: `## Les certifications

SAP propose des certifications de niveau associé pour chaque domaine :

- **SAP S/4HANA Sourcing and Procurement** pour MM ;
- **SAP S/4HANA Sales** pour SD.

Elles s'inscrivent et se préparent sur **SAP Learning** (learning.sap.com), où SAP publie pour chacune le **programme détaillé**, la pondération des thèmes et les parcours d'apprentissage gratuits associés. Les codes d'examen et les modalités changent régulièrement : vérifiez-les sur le site avant de vous inscrire.

Conseil : passez d'abord la certification du module que vous visez en premier poste, puis la seconde six mois après.

## Ce que la certification ne remplace pas

Un recruteur valorise autant la **pratique** : un système d'entraînement utilisé régulièrement, un cas complet que vous savez raconter, des paramétrages que vous avez réalisés vous-même. Le cas final de ce parcours est fait pour cela.

## Préparer un entretien

**Les questions techniques** portent presque toujours sur :

- les cycles P2P et O2C, avec les écritures ;
- les déterminations (comptes, prix, type de poste, poste d'expédition) ;
- les différences entre ECC et S/4HANA ;
- un incident que vous avez résolu.

**Les questions de mise en situation** : « Un client veut 12 niveaux d'approbation, que faites-vous ? » La bonne réponse suit toujours le même plan : comprendre le besoin, proposer le standard, chiffrer l'écart, recommander.

**Votre présentation** : deux minutes, en français et en anglais. Qui vous êtes, ce que vous savez faire (processus, paramétrage, outils), un exemple concret, ce que vous cherchez.

## Continuer à progresser

| Rythme | Action |
|---|---|
| Chaque semaine | Dérouler un flux complet dans le système ; lire un article de la SAP Community |
| Chaque mois | Approfondir un sujet : lots, variantes, gestion avancée des retours, aATP |
| Chaque trimestre | Lire les nouveautés de la dernière version de S/4HANA dans le document What's New |

**Sujets à explorer ensuite** : gestion des lots, détermination des sorties (BRF+), EDI et IDoc, EWM, Transportation Management, Fiori analytique, SAP Ariba pour les achats, intégration avec la production (PP).

## Votre plan pour les 30 prochains jours

1. Générez votre **synthèse** et traitez les notions à revoir.
2. Refaites les quiz dont le score est inférieur à 80 %.
3. Rejouez le P2P et l'O2C dans un système, sans notes.
4. Répétez votre présentation et les vingt questions d'entretien des fiches de révision.
5. Fixez une date d'examen.`,
        keyPoints: [
          "Certifications visées : S/4HANA Sourcing and Procurement et S/4HANA Sales, à vérifier sur SAP Learning.",
          "La pratique sur système et un cas que l'on sait raconter comptent autant que la certification.",
          "Entretien : cycles, déterminations, différences ECC et S/4HANA, un incident résolu.",
          "Répondre aux mises en situation : besoin, standard, écart chiffré, recommandation.",
          "Plan à 30 jours : synthèse, quiz, pratique, présentation, date d'examen.",
        ],
      })
      .cas({
        title: "Générer et exploiter sa synthèse de préparation",
        level: "intermediaire",
        min: 15,
        objective: "Produire la synthèse de préparation et planifier les dernières révisions.",
        href: `${BASE}/synthese`,
        content: `Vous avez terminé le parcours. Il reste à transformer vos résultats en plan d'action :

1. Ouvrez la page **Synthèse certification** et générez votre synthèse.
2. Lisez l'indice de préparation et la couverture par module : repérez les modules à consolider.
3. Parcourez les notions à revoir : relisez la leçon liée et refaites le quiz correspondant.
4. Suivez le plan de révision proposé, ou adaptez-le à votre date d'examen.
5. Copiez votre sauvegarde de progression pour la conserver.`,
        tasks: [
          "Synthèse générée et lue.",
          "Modules à consolider identifiés.",
          "Notions à revoir traitées ou planifiées.",
          "Date d'examen ou d'entretien fixée.",
        ],
      })
      .done(),
  ],
  useCases: [
    {
      id: "m10-uc1",
      moduleId: "m10",
      title: "Un démarrage sans tranches de numéros",
      client: "Entreprise de distribution, démarrage un lundi matin",
      situation: "À l'ouverture, aucune commande ne peut être créée : « Tranche de numéros inexistante ». Le paramétrage a été transporté, mais pas les tranches de numéros.",
      challenge: "Rétablir le service en moins d'une heure et éviter que cela se reproduise.",
      approach: [
        "Recréer immédiatement les tranches de numéros manquantes en production, avec l'accord du chef de projet.",
        "Vérifier toutes les tranches par rapport à la liste du système de test.",
        "Ajouter au plan de bascule une section « objets non transportés » : tranches de numéros, classification, fiches de condition.",
        "Prévoir un test de fumée après la bascule : créer un document de chaque type avant l'ouverture.",
      ],
      outcome: "Service rétabli en 40 minutes. Le plan de bascule type du cabinet a été complété.",
      lesson: "Le plan de bascule doit lister tout ce qui ne voyage pas par transport, et se terminer par un test réel de chaque processus.",
    },
    {
      id: "m10-uc2",
      moduleId: "m10",
      title: "Le spécifique de trop",
      client: "Industriel en migration vers S/4HANA",
      situation: "Le client a 600 programmes spécifiques hérités d'ECC. L'équipe veut tous les reconduire « par sécurité ».",
      challenge: "Réduire la dette sans retirer de fonctions réellement utilisées.",
      approach: [
        "Mesurer l'usage réel de chaque programme sur 12 mois.",
        "Classer : inutilisé, remplaçable par le standard S/4HANA ou une app Fiori, à conserver.",
        "Présenter aux métiers le standard qui remplace leurs rapports spécifiques.",
        "Ne migrer que les programmes à conserver, après adaptation.",
      ],
      outcome: "170 programmes conservés sur 600. Coût de migration et de tests divisé par trois.",
      lesson: "Une migration est l'occasion de revenir au standard. La question n'est pas « peut-on le garder ? » mais « s'en sert-on encore ? ».",
    },
  ],
  glossary: [
    { term: "Vente par tiers (Third-Party)", definition: "Vente où le fournisseur livre directement le client final, sans passage par notre stock.", moduleId: "m10" },
    { term: "Facture inter-sociétés", definition: "Facture interne entre deux sociétés du groupe lors d'une vente ou d'un transfert entre elles.", moduleId: "m10" },
    { term: "Ordre de transport", definition: "Conteneur qui transporte le paramétrage ou le code d'un système à l'autre (DEV, QAS, PRD).", moduleId: "m10" },
    { term: "RICEFW", definition: "Reports, Interfaces, Conversions, Enhancements, Forms, Workflows : les familles de développements spécifiques.", moduleId: "m10" },
    { term: "Spécification fonctionnelle", definition: "Document rédigé par le consultant pour décrire un développement à réaliser.", moduleId: "m10" },
    { term: "SAP Activate", definition: "Méthode de projet SAP en six phases : Discover, Prepare, Explore, Realize, Deploy, Run.", moduleId: "m10" },
    { term: "Recette utilisateur (UAT)", definition: "Tests réalisés par les utilisateurs clés pour valider la solution avant le démarrage.", moduleId: "m10" },
    { term: "Test d'intégration (SIT)", definition: "Test d'un processus de bout en bout à travers plusieurs modules.", moduleId: "m10" },
    { term: "Bascule (Cutover)", definition: "Ensemble ordonné des tâches pour passer de l'ancien système à SAP au moment du démarrage.", moduleId: "m10" },
    { term: "Hypercare", definition: "Période de support renforcé juste après le démarrage.", moduleId: "m10" },
    { term: "Utilisateur clé (Key User)", definition: "Représentant du métier qui participe à la conception, teste et forme ses collègues.", moduleId: "m10" },
    { term: "Greenfield / Brownfield", definition: "Nouvelle implémentation de S/4HANA, ou conversion d'un système ECC existant.", moduleId: "m10" },
  ],
  faq: [
    { q: "Faut-il se spécialiser en MM ou en SD ?", a: "Commencez par celui qui correspond à votre expérience métier : achats et logistique pour MM, commerce et administration des ventes pour SD. Connaître les bases de l'autre est un vrai atout, car les deux modules s'intègrent en permanence.", moduleId: "m10" },
    { q: "Combien de temps faut-il pour être opérationnel ?", a: "Ce parcours donne les bases en 8 semaines. Comptez ensuite plusieurs mois de pratique sur un système et un premier projet ou un poste de support pour devenir autonome.", moduleId: "m10" },
    { q: "Le consultant fonctionnel doit-il savoir déboguer ?", a: "Ce n'est pas indispensable au début. Savoir poser un point d'arrêt et lire des variables devient utile avec l'expérience, mais la priorité reste les processus, le paramétrage et les outils d'analyse standard.", moduleId: "m10" },
  ],
};
