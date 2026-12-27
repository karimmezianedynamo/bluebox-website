import type { ModuleContent } from "../types";
import { day } from "./h";

export const m4: ModuleContent = {
  moduleId: "m4",
  activities: [
    // ───────────── Semaine 2 · Jour 4 ─────────────
    ...day("m4", 2, 4)
      .lesson({
        title: "De la demande d'achat à la commande",
        level: "debutant",
        min: 30,
        objective: "Créer une demande d'achat et une commande, et lire la structure d'une commande.",
        content: `## Le début du cycle Procure-to-Pay

| Étape | Document | Transaction | Écriture comptable |
|---|---|---|---|
| 1. Besoin | Demande d'achat (DA) | ME51N | Non |
| 2. Commande | Commande d'achat | ME21N | Non |
| 3. Réception | Document article | MIGO | Oui |
| 4. Facture | Facture fournisseur | MIRO | Oui |
| 5. Paiement | Pièce de paiement | F110 | Oui |

## La demande d'achat

La **demande d'achat** (Purchase Requisition, PR) est un document **interne** : un service exprime un besoin. Elle peut être créée à la main (**ME51N**) ou automatiquement par le **MRP**. Elle n'engage pas l'entreprise envers un fournisseur.

Transactions : ME51N, ME52N, ME53N ; **ME5A** liste des demandes ; **ME57** affecter une source et transformer en commandes ; **ME59N** transformation automatique en commandes.

## La commande d'achat

La **commande** (Purchase Order, PO) est un document **externe**, envoyé au fournisseur : elle engage juridiquement. Transactions **ME21N**, **ME22N**, **ME23N** ; listes **ME2N** (par numéro), **ME2L** (par fournisseur), **ME2M** (par article).

Elle se compose de trois niveaux :

- **En-tête** : fournisseur, organisation d'achats, groupe d'acheteurs, société, devise, conditions de paiement, incoterms. Table **EKKO**.
- **Postes** : article, quantité, prix, division, magasin, date de livraison. Table **EKPO**.
- **Échéances et imputations** : dates de livraison détaillées (EKET), imputations comptables (EKKN).

L'onglet **Historique de commande** du poste montre les réceptions et factures déjà saisies (table EKBE).

## Deux champs qui changent le processus

**Le type d'imputation** (colonne A) indique qui supporte le coût :

| Valeur | Signification | Effet |
|---|---|---|
| vide | Achat pour le stock | Le stock augmente à la réception |
| K | Centre de coûts | Consommation directe, charge à la réception |
| A | Immobilisation | Mise à l'actif |
| F | Ordre | Imputé à un ordre interne ou de fabrication |
| P | Projet | Imputé à un élément d'OTP |

**Le type de poste** (colonne I) indique le mode d'approvisionnement :

| Valeur | Signification |
|---|---|
| vide | Standard |
| K | Consignation |
| L | Sous-traitance |
| S | Livraison directe à un tiers |
| U | Transfert de stock |
| D | Prestation de service |

## Les indicateurs de pilotage du poste

Dans l'onglet **Livraison** et **Facture** du poste : **Entrée de marchandises** prévue, **EM non valorisée**, **Entrée de facture** prévue, **Contrôle de facture basé sur l'EM**, **Livraison finale**. Ils décident des étapes suivantes.

## Créer une commande rapidement

Dans ME21N, le panneau **Synthèse des documents** permet de sélectionner des demandes d'achat ouvertes et de les **glisser dans le panier** : la commande se remplit par référence. Dans Fiori : Gérer les demandes d'achat, puis Créer une commande.`,
        keyPoints: [
          "Demande d'achat = document interne ; commande = document externe qui engage.",
          "Commande : en-tête (EKKO), postes (EKPO), échéances (EKET), imputations (EKKN).",
          "Type d'imputation K, A, F, P : achat pour consommation et non pour le stock.",
          "Type de poste K, L, S, U, D : processus d'achat spéciaux.",
          "ME21N avec référence à une demande d'achat via la synthèse des documents.",
        ],
      })
      .exercise({
        title: "Créer une demande d'achat et la transformer en commande",
        level: "debutant",
        min: 35,
        objective: "Dérouler les deux premières étapes du P2P et vérifier les liens entre documents.",
        context: `Le magasin de Casablanca a besoin de **500 pièces** du Disjoncteur 16A créé en semaine 2, jour 1, pour dans 10 jours. Le fournisseur est Électro Fournitures, avec la fiche infos-achats à 45 MAD.

En parallèle, le service administratif veut **10 cartons de papier** (sans fiche article) imputés au centre de coûts de l'administration.`,
        steps: [
          "ME51N : créez une demande d'achat de 500 PC pour votre article, division 1710, date de livraison à J+10.",
          "Vérifiez que la source a été proposée (onglet Source d'approvisionnement). Sinon, bouton Affecter source.",
          "ME21N : ouvrez la synthèse des documents, sélectionnez vos demandes d'achat, glissez la demande dans le panier.",
          "Contrôlez le prix repris (45 MAD), les conditions de paiement et les incoterms repris du fournisseur.",
          "Ajoutez un second poste sans article : type d'imputation K, texte « Papier A4 », quantité 10, unité CAR, prix 180, groupe de marchandises, centre de coûts et compte général.",
          "Sauvegardez. Affichez ensuite la demande d'achat dans ME53N, onglet Statut.",
          "Dans SE16N, table EKPO, affichez les deux postes de votre commande.",
        ],
        deliverable: "Les numéros de la demande et de la commande, et une explication en 3 lignes de la différence entre les deux postes.",
        solution: `## Ce que vous devez constater

- Le poste 10 reprend l'article, la quantité, la date et le **prix de la fiche infos-achats**. Les conditions de paiement et incoterms viennent du **rôle FLVN01** du fournisseur.
- La demande d'achat, onglet Statut, indique « Commande créée » avec le numéro de commande : SAP garde le lien entre les documents.
- Dans **EKPO**, le poste 10 a un numéro d'article (MATNR) et pas de type d'imputation ; le poste 20 n'a pas d'article, il a un **texte**, un groupe de marchandises et le type d'imputation **K** (zone KNTTP).

## Différence entre les deux postes

Le poste 10 est un achat **pour le stock** : à la réception, la quantité et la valeur du stock augmentent. Le poste 20 est un achat **pour consommation** : à la réception, la charge est passée directement sur le centre de coûts, il n'y a pas de stock. Pour un poste sans fiche article, le groupe de marchandises et un type d'imputation sont obligatoires.

> Si le prix ne se propose pas : vérifiez les dates de validité de la condition dans ME13, et que la fiche infos existe pour la bonne organisation d'achats (et la bonne division si elle est spécifique à une division).`,
      })
      .quiz({
        title: "Quiz : demande d'achat et commande",
        level: "debutant",
        min: 10,
        objective: "Valider la structure des documents d'achat.",
        questions: [
          {
            question: "Quelle affirmation est vraie pour la demande d'achat ?",
            options: ["Elle est envoyée au fournisseur", "Elle crée une écriture comptable", "C'est un document interne qui peut être créé par le MRP", "Elle contient les conditions de paiement négociées"],
            answer: 2,
            explanation: "La demande d'achat est interne, créée manuellement ou par le MRP. Elle n'est pas envoyée au fournisseur, ne génère aucune écriture et ne porte pas les conditions négociées, qui figurent dans la commande.",
            concept: "Demande d'achat",
          },
          {
            question: "Dans quelle table trouve-t-on les postes d'une commande d'achat ?",
            options: ["EKKO", "EKPO", "EBAN", "MARA"],
            answer: 1,
            explanation: "EKPO contient les postes, EKKO les en-têtes. EBAN contient les demandes d'achat et MARA les données générales des articles.",
            concept: "Tables des documents d'achat",
          },
          {
            question: "Un poste de commande porte le type d'imputation K. Que se passe-t-il à l'entrée de marchandises ?",
            options: ["Le stock augmente en quantité et en valeur", "La charge est imputée directement au centre de coûts", "Rien, il faut attendre la facture", "Le stock augmente en quantité seulement"],
            answer: 1,
            explanation: "K signifie centre de coûts : l'achat est consommé directement, la charge est comptabilisée à la réception sans passer par le stock. L'augmentation du stock concerne les postes sans type d'imputation.",
            concept: "Type d'imputation",
          },
          {
            question: "Quel type de poste utilise-t-on pour une commande de sous-traitance ?",
            options: ["K", "L", "U", "S"],
            answer: 1,
            explanation: "L désigne la sous-traitance. K est la consignation, U le transfert de stock, S la livraison directe à un tiers.",
            concept: "Type de poste",
          },
        ],
      })
      .done(),

    // ───────────── Semaine 2 · Jour 5 ─────────────
    ...day("m4", 2, 5)
      .lesson({
        title: "Paramétrer les documents d'achat",
        level: "intermediaire",
        min: 30,
        objective: "Créer un type de document d'achat, sa tranche de numéros et sa sélection de zones.",
        content: `## Le type de document

Chaque document d'achat a un **type de document**. Standard : **NB** pour la commande normale, **FO** pour la commande-cadre à limite de valeur, **UB** pour la commande de transfert, **NB** aussi pour la demande d'achat, **MK** et **WK** pour les contrats, **LP** pour le programme de livraison.

Le type de document contrôle :

- la **tranche de numéros** (interne ou externe) ;
- l'**intervalle des numéros de poste** (10, 20, 30...) ;
- la **clé de sélection des zones** (quels champs sont obligatoires, facultatifs, affichés, masqués) ;
- les **types de poste autorisés** ;
- le lien autorisé entre types de demande d'achat et types de commande ;
- pour les transferts, le caractère de contrôle (division fournisseur).

## Le chemin SPRO

**Gestion des articles, Achats, Commande d'achat** :

| Activité | Contenu |
|---|---|
| Définir les tranches de numéros | Intervalles par catégorie de document (OMH6) |
| Définir les types de document | Créer ZNB par copie de NB, types de poste autorisés, lien avec les demandes d'achat |
| Définir la présentation d'écran au niveau document | Clés de sélection de zones (NBF pour NB) |
| Fixer les limites de tolérance pour l'écart de prix | Clés PE et SE par société |

La même logique s'applique dans les nœuds **Demande d'achat**, **Contrat** et **Programme de livraison**.

## La sélection des zones

Un champ peut être **obligatoire**, **facultatif**, **affiché seulement** ou **masqué**. Le statut final vient de la combinaison de plusieurs clés : celle du type de document, celle de la transaction (ME21N, ME22N), celle du type de poste et celle du type d'imputation. La règle : le statut le plus restrictif gagne (masqué, puis affiché, puis obligatoire, puis facultatif).

Exemple de besoin fréquent : « rendre le numéro de suivi du besoin obligatoire pour les commandes de frais généraux ». On crée un type de document ZFG avec sa propre clé de sélection de zones.

## Autres réglages achats utiles

| Besoin | Où |
|---|---|
| Valeurs par défaut par acheteur (groupe d'acheteurs, type de document) | Paramètre utilisateur EVO et « Définir valeurs par défaut pour acheteurs » |
| Autorisations fonctionnelles (modifier le prix, commander sans référence) | Paramètre utilisateur EFB |
| Types d'imputation et zones obligatoires | Achats, Imputation, Gérer les types d'imputation (OME9) |
| Contrôle des messages (transformer un avertissement en erreur) | Achats, Environnement, Définir les attributs des messages système |
| Impression et envoi de la commande | Achats, Messages (technique des conditions NACE) ou gestion des sorties BRF+ |

> Règle de projet : on ne modifie jamais un objet standard (NB). On le **copie** en ZNB et on modifie la copie. Les objets du client commencent par Z ou Y.`,
        keyPoints: [
          "Le type de document pilote la numérotation, la sélection des zones et les types de poste autorisés.",
          "Chemin : SPRO, Gestion des articles, Achats, Commande d'achat, Définir les types de document.",
          "On copie NB en ZNB ; on ne modifie pas le standard.",
          "Sélection de zones : obligatoire, facultatif, affiché, masqué ; le plus restrictif gagne.",
          "OME9 pour les types d'imputation, EVO et EFB pour les réglages par utilisateur.",
        ],
      })
      .exercise({
        title: "Créer le type de commande ZNB",
        level: "intermediaire",
        min: 40,
        objective: "Réaliser un premier paramétrage complet : tranche de numéros, type de document, sélection de zones.",
        context: `Atlas Distribution veut distinguer ses **commandes de frais généraux** des commandes de marchandises :

- numérotation séparée, commençant par 47 ;
- le champ **Demandeur** doit être obligatoire dans le poste ;
- seuls les postes standards et de service sont autorisés ;
- les commandes doivent pouvoir être créées à partir des demandes d'achat de type NB.`,
        steps: [
          "SPRO, Achats, Commande d'achat, Définir les tranches de numéros : créez l'intervalle 47 de 4700000000 à 4799999999, interne.",
          "Présentation d'écran au niveau document : copiez la clé NBF en ZNBF. Dans le groupe de zones « Données de base, poste », rendez le Demandeur obligatoire.",
          "Définir les types de document : copiez NB en ZNB (avec ses entrées dépendantes), désignation « Commande frais généraux ».",
          "Dans ZNB : tranche de numéros interne 47, clé de sélection de zones ZNBF.",
          "Types de poste autorisés pour ZNB : gardez standard (vide) et D ; supprimez les autres.",
          "Lien demande d'achat et type de document : vérifiez que NB vers ZNB est présent pour ces types de poste.",
          "Sauvegardez dans un ordre de transport customizing et testez dans ME21N avec le type ZNB.",
        ],
        deliverable: "Le numéro de la commande test (commençant par 47), le message obtenu quand le Demandeur est vide, et le numéro de votre ordre de transport.",
        solution: `## Résultat attendu

- ME21N avec le type **ZNB** : la commande sauvegardée reçoit un numéro en **47...**.
- Si le Demandeur est vide, SAP refuse la sauvegarde avec un message du type « Renseignez toutes les zones obligatoires ».
- Avec un type de poste K (consignation), SAP refuse : « Type de poste K non autorisé pour le type de document ZNB ».
- L'ordre de transport est visible dans **SE10**, avec vos entrées de tables (T161 pour les types de document, T162 pour la sélection de zones).

## Les erreurs classiques

- **Copier sans les entrées dépendantes** : le type ZNB n'a aucun type de poste autorisé, la saisie d'un poste échoue.
- **Oublier le lien avec les demandes d'achat** : impossible de créer une commande ZNB par référence à une demande NB.
- **Chevauchement des tranches de numéros** : SAP refuse un intervalle qui recoupe un intervalle existant.

## Ce que vous venez d'apprendre

C'est le schéma de presque tous les paramétrages MM et SD : **copier un objet standard, ajuster ses contrôles, l'affecter, tester, transporter**. Vous le referez pour les types de commande client, de livraison et de facture.

> Les tranches de numéros ne sont en général **pas transportées** : on les recrée à la main dans chaque système. Notez-le dans votre plan de bascule.`,
        tips: ["Tenez un cahier de paramétrage : chemin SPRO, t-code, table, valeur, raison. C'est votre base pour la documentation projet."],
      })
      .quiz({
        title: "Quiz : paramétrage des achats",
        level: "intermediaire",
        min: 10,
        objective: "Valider le rôle du type de document et de la sélection des zones.",
        questions: [
          {
            question: "Quel élément n'est PAS contrôlé par le type de document d'achat ?",
            options: ["La tranche de numéros", "Les types de poste autorisés", "Le prix de l'article", "La sélection des zones"],
            answer: 2,
            explanation: "Le prix vient des conditions (fiche infos, contrat). Le type de document pilote la numérotation, les types de poste autorisés, la sélection des zones et les liens avec les demandes d'achat.",
            concept: "Type de document d'achat",
          },
          {
            question: "Quelle est la bonne pratique pour adapter le type de commande NB aux besoins d'un client ?",
            options: ["Modifier directement NB", "Copier NB en ZNB et modifier la copie", "Créer ZNB de zéro sans copie", "Demander un développement ABAP"],
            answer: 1,
            explanation: "On préserve le standard et on travaille sur une copie dans l'espace de noms client (Z ou Y). Créer de zéro oublierait les entrées dépendantes ; un développement est inutile pour un besoin couvert par le paramétrage.",
            concept: "Copie d'objets standard",
          },
          {
            question: "Un champ est facultatif selon le type de document mais masqué selon le type de poste. Quel est son statut final ?",
            options: ["Facultatif", "Obligatoire", "Affiché", "Masqué"],
            answer: 3,
            explanation: "Le statut le plus restrictif l'emporte, dans l'ordre masqué, affiché, obligatoire, facultatif. Le champ sera donc masqué.",
            concept: "Sélection des zones",
          },
          {
            question: "Que faut-il prévoir pour les tranches de numéros lors de la mise en production ?",
            options: ["Rien, elles sont transportées automatiquement avec leur compteur", "Les recréer ou les vérifier manuellement dans chaque système", "Les supprimer en développement", "Les stocker dans la fiche article"],
            answer: 1,
            explanation: "Les tranches de numéros sont normalement gérées manuellement dans chaque système, car transporter un compteur risquerait d'écraser les numéros déjà utilisés. C'est une tâche classique du plan de bascule.",
            concept: "Tranches de numéros",
          },
        ],
      })
      .done(),

    // ───────────── Semaine 3 · Jour 1 ─────────────
    ...day("m4", 3, 1)
      .lesson({
        title: "Contrats-cadres, programmes de livraison et appels d'offres",
        level: "intermediaire",
        min: 25,
        objective: "Choisir entre commande simple, contrat et programme de livraison, et connaître le flux d'appel d'offres.",
        content: `## Les contrats-cadres

Un **contrat-cadre** (Outline Agreement) est un accord de longue durée avec un fournisseur. Il ne contient **pas de date de livraison** : on le consomme par des documents d'appel.

| Type | Code | Principe | Appel |
|---|---|---|---|
| Contrat sur quantité | MK | S'engager sur une quantité totale (10 000 pièces sur l'année) | Commande avec référence au contrat |
| Contrat sur valeur | WK | S'engager sur un montant total (500 000 MAD) | Commande avec référence au contrat |
| Programme de livraison | LP | Accord avec échéancier de livraisons | Échéances (pas de commande) |

Transactions contrat : **ME31K**, ME32K, ME33K. La commande qui consomme le contrat est une **commande d'appel** (release order) : dans ME21N, on saisit le numéro de contrat et le poste. Le contrat suit la quantité ou la valeur déjà appelée (onglet Documentation des appels).

Un contrat peut être **centralisé** : créé par une organisation d'achats de référence sans division, il est utilisable par toutes les divisions.

## Le programme de livraison

Le **programme de livraison** (Scheduling Agreement) convient aux flux répétitifs (industrie automobile, emballages). On crée l'accord (**ME31L**) puis on gère les **échéances** (**ME38**) : date et quantité. Le MRP peut générer les échéances automatiquement, sans demande d'achat ni commande. La réception se fait dans MIGO avec référence au programme.

Avantages : moins de documents, délais plus courts, visibilité pour le fournisseur.

## Lequel choisir ?

| Situation | Outil |
|---|---|
| Achat ponctuel | Commande simple |
| Prix négocié sur l'année, besoins irréguliers | Contrat sur quantité ou sur valeur |
| Livraisons fréquentes et régulières d'un même article | Programme de livraison |
| Plusieurs articles avec un budget global | Contrat sur valeur |

## L'appel d'offres

Le flux classique :

1. **Appel d'offres** (RFQ) envoyé à plusieurs fournisseurs : **ME41**.
2. Saisie des **offres** reçues : **ME47**.
3. **Comparaison des prix** : **ME49**.
4. Refus des offres non retenues et création de la commande ou du contrat par référence à l'offre retenue.

Dans S/4HANA, ce flux est aussi proposé dans Fiori (Gérer les appels d'offres, Gérer les offres fournisseurs), et les grands groupes le font souvent dans SAP Ariba Sourcing.

> Les prix d'un contrat priment sur ceux de la fiche infos-achats quand la commande fait référence au contrat.`,
        keyPoints: [
          "Contrat sur quantité (MK), contrat sur valeur (WK), programme de livraison (LP).",
          "Un contrat n'a pas de date de livraison : on l'appelle par des commandes d'appel.",
          "Programme de livraison : échéances gérées dans ME38 ou par le MRP.",
          "Appel d'offres : ME41, offres ME47, comparaison ME49.",
          "Le prix du contrat prime sur la fiche infos-achats.",
        ],
      })
      .exercise({
        kind: "simulation",
        title: "Conseiller le bon type d'accord fournisseur",
        level: "intermediaire",
        min: 30,
        objective: "Recommander un outil d'achat adapté à trois situations et l'argumenter.",
        context: `## La situation

Atelier achats chez Maghreb Électro. Trois acheteurs décrivent leur quotidien :

- **Acheteuse emballages** : « Mon fournisseur de cartons livre l'usine de Tanger tous les mardis et jeudis. Je crée deux commandes par semaine, c'est toujours la même chose. »
- **Acheteur cuivre** : « J'ai négocié un prix pour 200 tonnes sur l'année. Les trois sites commandent quand ils en ont besoin. Je ne sais jamais combien on a déjà consommé. »
- **Acheteur maintenance** : « J'ai un budget annuel de 300 000 MAD chez un fournisseur de pièces détachées. Les articles varient à chaque fois. »`,
        steps: [
          "Pour chaque acheteur, choisissez l'outil SAP adapté.",
          "Justifiez chaque choix en une phrase qui reprend les mots de l'acheteur.",
          "Pour le cuivre, précisez comment rendre l'accord utilisable par les trois sites.",
          "Indiquez pour chacun la transaction de création et le document d'appel.",
          "Citez un bénéfice mesurable par cas.",
        ],
        deliverable: "Un tableau à 5 colonnes : acheteur, outil, justification, transactions, bénéfice.",
        solution: `## Recommandations

| Acheteur | Outil | Justification | Transactions | Bénéfice |
|---|---|---|---|---|
| Emballages | Programme de livraison (LP) | Livraisons fréquentes et régulières du même article | ME31L, échéances ME38 ou MRP | Plus de commandes à créer : environ 100 documents de moins par an |
| Cuivre | Contrat sur quantité (MK) centralisé | Prix négocié pour 200 tonnes, appels irréguliers de trois sites | ME31K sans division, puis commandes d'appel ME21N | Suivi en temps réel de la quantité appelée |
| Maintenance | Contrat sur valeur (WK) | Budget global, articles variables | ME31K type WK, poste avec groupe de marchandises, commandes d'appel | Contrôle du budget consommé |

## Détail pour le cuivre

Le contrat est créé par l'organisation d'achats de référence, **sans division dans le poste**. Chaque site crée ses commandes d'appel en référence au contrat. L'onglet Documentation des appels du contrat montre la quantité totale appelée par les trois sites.

## Détail pour la maintenance

Dans un contrat sur valeur, on peut créer un poste **sans article** avec le type de poste **W** (groupe de marchandises) : toute pièce de ce groupe peut être appelée, et le contrat suit la valeur cumulée.

> En atelier, reformulez le besoin avant de nommer l'outil : « Vous livrez à rythme fixe, donc un programme de livraison vous évitera de créer des commandes. » Le client retient le bénéfice, pas le code LP.`,
      })
      .quiz({
        title: "Quiz : contrats et appels d'offres",
        level: "intermediaire",
        min: 10,
        objective: "Valider les types d'accords-cadres et le flux d'appel d'offres.",
        questions: [
          {
            question: "Quel accord-cadre fonctionne avec des échéances de livraison au lieu de commandes d'appel ?",
            options: ["Contrat sur quantité MK", "Contrat sur valeur WK", "Programme de livraison LP", "Commande-cadre FO"],
            answer: 2,
            explanation: "Le programme de livraison se consomme par des échéances (date, quantité) gérées dans ME38 ou par le MRP. Les contrats MK et WK se consomment par des commandes d'appel. La commande-cadre FO est une commande à limite de valeur.",
            concept: "Programme de livraison",
          },
          {
            question: "Avec quelle transaction compare-t-on les offres des fournisseurs ?",
            options: ["ME41", "ME47", "ME49", "ME31K"],
            answer: 2,
            explanation: "ME49 affiche la comparaison des prix. ME41 crée l'appel d'offres, ME47 saisit les offres, ME31K crée un contrat.",
            concept: "Flux d'appel d'offres",
          },
          {
            question: "Une commande fait référence à un contrat, et une fiche infos-achats existe avec un autre prix. Quel prix est repris ?",
            options: ["Celui de la fiche infos-achats", "Celui du contrat", "La moyenne des deux", "Aucun, saisie manuelle"],
            answer: 1,
            explanation: "Quand la commande référence un contrat, les conditions du contrat priment. La fiche infos-achats n'est utilisée qu'en l'absence de référence à un contrat.",
            concept: "Priorité des prix d'achat",
          },
          {
            question: "Comment rendre un contrat utilisable par plusieurs divisions ?",
            options: ["Créer un contrat par division", "Créer un contrat centralisé sans division dans le poste", "Utiliser un programme de livraison", "Créer une fiche infos-achats par division"],
            answer: 1,
            explanation: "Un contrat centralisé, créé sans division, peut être appelé par toutes les divisions rattachées à l'organisation d'achats. Un contrat par division multiplierait les documents et empêcherait le suivi global.",
            concept: "Contrat centralisé",
          },
        ],
      })
      .done(),

    // ───────────── Semaine 3 · Jour 2 ─────────────
    ...day("m4", 3, 2)
      .lesson({
        title: "La stratégie de libération",
        level: "avance",
        min: 30,
        objective: "Expliquer et paramétrer l'approbation des documents d'achat par la stratégie de libération.",
        content: `## Le besoin

Presque tous les clients veulent une **approbation** des achats : « au-dessus de 50 000 MAD, le directeur doit valider ». Dans SAP MM classique, cela s'appelle la **stratégie de libération** (Release Strategy). Tant qu'un document n'est pas libéré, il est **bloqué** : une commande non libérée ne peut être ni envoyée ni réceptionnée.

## Les briques

| Brique | Rôle | Exemple |
|---|---|---|
| Caractéristique | Critère de décision, lié à une zone de la structure CEKKO | Valeur nette (GNETW), type de document (BSART), organisation d'achats (EKORG) |
| Classe | Regroupe les caractéristiques, type de classe **032** | Z_PO_LIB |
| Groupe de libération | Regroupe des stratégies, lié à la classe | 01 |
| Code de libération | Un approbateur ou un niveau | C1 chef de service, C2 directeur |
| Indicateur de libération | Statut du document | B bloqué, R libéré |
| Stratégie de libération | Combinaison : codes requis, ordre, valeurs des caractéristiques | S1 : valeur supérieure à 50 000, code C1 puis C2 |

## Les étapes de paramétrage

1. **CT04** : créer les caractéristiques, avec référence à la table **CEKKO** (pour les commandes) et à la zone voulue. Pour la valeur, autoriser les **intervalles**.
2. **CL02** : créer la classe de type 032 et y affecter les caractéristiques.
3. SPRO, **Achats, Commande d'achat, Procédure de libération pour commandes** : définir le groupe de libération, les codes, les indicateurs, puis les stratégies.
4. Dans chaque stratégie : les **conditions préalables** (C2 seulement après C1), les **statuts de libération**, et la **classification** (valeurs des caractéristiques : valeur nette supérieure à 50 000, type de document NB).
5. Tester avec la **simulation** intégrée, puis dans ME21N.

## L'utilisation

- Dans la commande, un onglet **Stratégie de libération** apparaît en en-tête.
- **ME28** : libération collective ; **ME29N** : libération individuelle.
- Pour les demandes d'achat : **ME54N** (individuelle), **ME55** (collective).

## Demandes d'achat : deux procédures

- **Sans classification** : libération par poste uniquement, critères limités. Ancienne méthode.
- **Avec classification** : libération par poste ou sur le document entier, critères libres. C'est celle qu'on utilise. Structure de référence **CEBAN**.

Pour les commandes, contrats et programmes de livraison, la libération se fait toujours **au niveau de l'en-tête**.

## Et dans S/4HANA ?

S/4HANA propose aussi le **workflow flexible** (Flexible Workflow), paramétré par des apps Fiori (Gérer les workflows pour les commandes d'achat), avec approbation dans l'app **My Inbox**. Les deux coexistent : la stratégie de libération classique reste très répandue, notamment après une conversion depuis ECC. En projet neuf, SAP recommande le workflow flexible.

> Question d'entretien fréquente : « Quelle table de communication pour la stratégie de libération des commandes ? » Réponse : CEKKO. Et pour les demandes d'achat : CEBAN.`,
        keyPoints: [
          "Stratégie de libération = approbation des documents d'achat ; non libéré = bloqué.",
          "Briques : caractéristiques (CT04), classe 032 (CL02), groupe, codes, indicateurs, stratégies.",
          "Structures de communication : CEKKO pour les commandes, CEBAN pour les demandes d'achat.",
          "Libération : ME29N et ME28 pour les commandes, ME54N et ME55 pour les demandes.",
          "S/4HANA propose aussi le workflow flexible avec approbation dans My Inbox.",
        ],
      })
      .exercise({
        title: "Concevoir une stratégie de libération à deux niveaux",
        level: "avance",
        min: 40,
        objective: "Traduire une règle d'approbation métier en objets de paramétrage.",
        context: `## La règle du client

Atlas Distribution, société 1710, pour les commandes de type NB et ZNB :

- jusqu'à 20 000 MAD : pas d'approbation ;
- de 20 000 à 100 000 MAD : approbation du **responsable achats** ;
- au-delà de 100 000 MAD : approbation du responsable achats **puis** du **directeur financier**.`,
        steps: [
          "Listez les caractéristiques nécessaires, avec la zone CEKKO de chacune.",
          "Nommez la classe et son type.",
          "Définissez les codes de libération.",
          "Définissez les stratégies : pour chacune, les codes, l'ordre et les valeurs de classification.",
          "Dites ce qui se passe pour une commande de 15 000 MAD et pourquoi.",
          "Listez 4 cas de test avec le résultat attendu.",
          "Si vous avez un système, réalisez le paramétrage et testez dans ME21N puis ME29N.",
        ],
        deliverable: "Un tableau de conception (caractéristiques, classe, codes, stratégies) et 4 cas de test.",
        solution: `## Conception

| Objet | Valeur |
|---|---|
| Caractéristique Z_PO_VALEUR | CEKKO-GNETW, numérique, devise MAD, intervalles autorisés |
| Caractéristique Z_PO_TYPE | CEKKO-BSART, valeurs multiples |
| Caractéristique Z_PO_SOCIETE | CEKKO-BUKRS |
| Classe | Z_PO_LIB, type 032 |
| Groupe de libération | Z1, classe Z_PO_LIB |
| Code R1 | Responsable achats |
| Code D1 | Directeur financier |
| Indicateurs | B (bloqué), R (libéré) |

| Stratégie | Codes | Ordre | Classification |
|---|---|---|---|
| S1 | R1 | R1 seul : B puis R | Valeur de 20 000,01 à 100 000 ; type NB, ZNB ; société 1710 |
| S2 | R1, D1 | D1 exige R1 ; B, B, puis R | Valeur supérieure à 100 000 ; type NB, ZNB ; société 1710 |

## Commande de 15 000 MAD

Aucune stratégie ne correspond : l'onglet Stratégie de libération n'apparaît pas et la commande est directement utilisable. C'est le comportement voulu. Attention : si l'on préfère que toute commande ait une stratégie, on crée une stratégie S0 à libération automatique, mais ce n'est pas nécessaire.

## Cas de test

| Cas | Attendu |
|---|---|
| NB, 15 000 MAD | Pas de stratégie, commande utilisable |
| NB, 60 000 MAD | Stratégie S1, bloquée ; libérée après R1 dans ME29N |
| ZNB, 250 000 MAD | Stratégie S2 ; après R1 encore bloquée ; libérée après D1 |
| NB, 60 000 MAD, puis modification à 150 000 MAD après libération | La stratégie est redéterminée (S2) et la commande est de nouveau bloquée |

## Erreurs classiques

- Caractéristique valeur **sans devise** ou sans intervalles : la stratégie ne se déclenche jamais.
- Oublier une caractéristique dans la classification d'une stratégie : valeur vide égale non-correspondance.
- Intervalles qui se chevauchent : deux stratégies possibles, résultat imprévisible.

> La classification n'est pas transportée comme le reste du paramétrage : elle se recrée (ou se transfère par ALE) dans chaque système. À inscrire au plan de bascule.`,
        tips: ["Quand une stratégie ne se déclenche pas, vérifiez d'abord la classification avec CL24N ou CL30N, en saisissant les valeurs de la commande."],
      })
      .quiz({
        title: "Quiz : stratégie de libération",
        level: "avance",
        min: 10,
        objective: "Valider les briques et transactions de la stratégie de libération.",
        questions: [
          {
            question: "Quel type de classe utilise-t-on pour la stratégie de libération ?",
            options: ["001", "023", "032", "300"],
            answer: 2,
            explanation: "La classe de type 032 est réservée aux stratégies de libération. 001 est la classe d'articles, 023 la classe de lots, 300 la configuration de variantes.",
            concept: "Classe 032 et caractéristiques",
          },
          {
            question: "Quelle structure de communication sert aux caractéristiques de libération des commandes d'achat ?",
            options: ["CEBAN", "CEKKO", "EKPO", "KOMP"],
            answer: 1,
            explanation: "CEKKO est la structure pour les documents d'achat (commandes, contrats). CEBAN sert aux demandes d'achat. EKPO est la table des postes et KOMP une structure de la tarification.",
            concept: "Structures CEKKO et CEBAN",
          },
          {
            question: "Que peut-on faire avec une commande soumise à libération et non encore libérée ?",
            options: ["La réceptionner dans MIGO", "L'envoyer au fournisseur", "La modifier, mais ni l'envoyer ni la réceptionner", "Saisir la facture"],
            answer: 2,
            explanation: "Une commande bloquée peut être modifiée, mais elle ne peut pas être éditée vers le fournisseur ni faire l'objet d'une entrée de marchandises. La facture suppose une commande valide et, en général, une réception.",
            concept: "Effet du blocage de libération",
          },
          {
            question: "Avec quelle transaction libère-t-on individuellement une commande d'achat ?",
            options: ["ME54N", "ME29N", "ME55", "ME22N"],
            answer: 1,
            explanation: "ME29N libère une commande. ME54N libère une demande d'achat, ME55 fait la libération collective des demandes, ME22N modifie une commande sans la libérer.",
            concept: "Transactions de libération",
          },
        ],
      })
      .done(),
  ],
  useCases: [
    {
      id: "m4-uc1",
      moduleId: "m4",
      title: "Trop de niveaux d'approbation",
      client: "Groupe hôtelier, 25 établissements",
      situation: "Le client demande 7 niveaux d'approbation selon le montant, l'établissement, la famille d'achat et le demandeur. La première conception donne plus de 300 stratégies de libération.",
      challenge: "Répondre au besoin de contrôle sans construire un paramétrage impossible à maintenir.",
      approach: [
        "Mesurer la réalité : 85 % des commandes sont inférieures à 5 000 MAD.",
        "Proposer 3 seuils au lieu de 7 et retirer le critère demandeur.",
        "Orienter le client vers le workflow flexible S/4HANA, où l'approbateur peut être déterminé par le centre de coûts ou la hiérarchie.",
        "Prévoir la délégation et la substitution dans My Inbox.",
      ],
      outcome: "12 règles de workflow au lieu de 300 stratégies, délai moyen d'approbation divisé par deux.",
      lesson: "Un besoin d'approbation se challenge avec des chiffres. Chaque critère ajouté multiplie les règles à maintenir.",
    },
    {
      id: "m4-uc2",
      moduleId: "m4",
      title: "Des commandes sans demande d'achat",
      client: "Entreprise de BTP",
      situation: "Les chefs de chantier appellent directement les fournisseurs. Les commandes sont saisies dans SAP après la livraison, seulement pour pouvoir payer la facture.",
      challenge: "Ramener les achats dans le processus sans bloquer les chantiers.",
      approach: [
        "Identifier les familles concernées : surtout des consommables de faible valeur.",
        "Mettre en place des contrats sur valeur par fournisseur local, avec appels simplifiés.",
        "Donner aux chefs de chantier une app Fiori de demande d'achat en libre-service.",
        "Suivre l'indicateur « commandes créées après la date de facture ».",
      ],
      outcome: "La part des commandes de régularisation passe de 60 % à 15 % en six mois.",
      lesson: "Un processus contourné est souvent un processus trop lourd. Simplifiez-le avant d'ajouter des contrôles.",
    },
  ],
  glossary: [
    { term: "Demande d'achat (PR)", definition: "Document interne exprimant un besoin d'achat, créé manuellement ou par le MRP.", moduleId: "m4" },
    { term: "Commande d'achat (PO)", definition: "Document envoyé au fournisseur, qui engage l'entreprise sur des quantités, prix et dates.", moduleId: "m4" },
    { term: "Type d'imputation", definition: "Clé du poste (K, A, F, P) indiquant l'objet qui supporte le coût d'un achat non stocké.", moduleId: "m4" },
    { term: "Type de poste (achats)", definition: "Clé du poste (K, L, S, U, D) indiquant le mode d'approvisionnement.", moduleId: "m4" },
    { term: "Type de document", definition: "Clé (NB, UB, MK...) qui pilote la numérotation, les zones et les postes autorisés d'un document.", moduleId: "m4" },
    { term: "Contrat-cadre (Outline Agreement)", definition: "Accord de longue durée avec un fournisseur, sur quantité ou sur valeur, consommé par des commandes d'appel.", moduleId: "m4" },
    { term: "Programme de livraison (Scheduling Agreement)", definition: "Accord-cadre consommé par des échéances de livraison, sans commande.", moduleId: "m4" },
    { term: "Appel d'offres (RFQ)", definition: "Demande de prix envoyée à plusieurs fournisseurs avant de choisir une source.", moduleId: "m4" },
    { term: "Stratégie de libération", definition: "Procédure d'approbation des documents d'achat basée sur des caractéristiques et des codes de libération.", moduleId: "m4" },
    { term: "Workflow flexible", definition: "Procédure d'approbation S/4HANA paramétrée dans Fiori, avec validation dans My Inbox.", moduleId: "m4" },
    { term: "Sélection des zones", definition: "Réglage qui rend un champ obligatoire, facultatif, affiché ou masqué.", moduleId: "m4" },
  ],
  faq: [
    { q: "Une commande d'achat est-elle possible sans demande d'achat ?", a: "Oui, techniquement. Beaucoup de clients imposent toutefois la demande d'achat par le paramètre utilisateur EFB ou par l'organisation, afin de séparer le rôle du demandeur et celui de l'acheteur.", moduleId: "m4" },
    { q: "Pourquoi ma stratégie de libération ne se déclenche-t-elle pas ?", a: "Les causes habituelles : une caractéristique sans valeur dans la classification, la caractéristique valeur sans devise ou sans intervalle, une devise de commande différente non convertie, ou une classification non recréée dans le système cible.", moduleId: "m4" },
    { q: "Faut-il utiliser la stratégie de libération ou le workflow flexible ?", a: "En nouveau projet S/4HANA, SAP recommande le workflow flexible. Après une conversion depuis ECC, les clients gardent souvent la stratégie classique. Un consultant doit connaître les deux.", moduleId: "m4" },
  ],
};
