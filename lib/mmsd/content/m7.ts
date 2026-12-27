import type { ModuleContent } from "../types";
import { day } from "./h";

export const m7: ModuleContent = {
  moduleId: "m7",
  activities: [
    // ───────────── Semaine 5 · Jour 1 ─────────────
    ...day("m7", 5, 1)
      .lesson({
        title: "Le Business Partner client et les fonctions partenaires",
        level: "debutant",
        min: 30,
        objective: "Créer un client dans BP avec ses données de vente et comprendre les quatre fonctions partenaires.",
        content: `## Le cycle Order-to-Cash en un coup d'œil

| Étape | Document | Transaction | Écriture comptable |
|---|---|---|---|
| Avant-vente | Demande d'offre, offre | VA11, VA21 | Non |
| Commande | Commande client | VA01 | Non |
| Expédition | Livraison, prélèvement | VL01N | Non |
| Sortie de marchandises | Document article 601 | VL02N | Oui : coût des ventes à stock |
| Facturation | Facture | VF01 | Oui : client à chiffre d'affaires |
| Encaissement | Paiement | F-28 | Oui |

Le symétrique exact du P2P : là où MM réceptionne puis reçoit une facture, SD expédie puis émet une facture.

## Le client est un Business Partner

| Rôle BP | Nom | Niveau | Contenu |
|---|---|---|---|
| 000000 | Partenaire général | Mandant | Nom, adresse, numéros fiscaux |
| FLCU00 | Client (comptabilité) | Société | Compte collectif, conditions de paiement, relances |
| FLCU01 | Client | Domaine commercial | Données de vente, expédition, facturation, partenaires |
| UKM000 | Gestion du crédit | Segment de crédit | Limite de crédit, classe de risque |

Pour saisir une commande, il faut **FLCU01** sur le bon **domaine commercial**. Pour facturer en comptabilité, **FLCU00** sur la société.

## Les données de vente (rôle FLCU01, bouton Vente)

| Onglet | Champs importants | Effet |
|---|---|---|
| Commandes | Secteur de vente, groupe de clients, devise, **schéma client**, groupe de prix, liste de prix | Statistiques et détermination des prix |
| Expédition | **Priorité de livraison**, **condition d'expédition**, division de livraison, livraisons partielles autorisées, regroupement de commandes | Détermination du poste d'expédition et de l'itinéraire, règles de livraison |
| Facturation | **Incoterms**, **conditions de paiement**, **groupe d'imputation**, classification fiscale, dates de facturation | Prix, échéance, comptes de produits, TVA |
| Fonctions partenaires | Donneur d'ordre, réceptionnaire, destinataire de facture, payeur | Qui commande, reçoit, est facturé, paie |

## Les quatre fonctions partenaires obligatoires

| Fonction | Code FR | Code EN | Rôle |
|---|---|---|---|
| Donneur d'ordre | AG | SP (Sold-to party) | Passe la commande ; ses données pilotent les prix |
| Réceptionnaire des marchandises | WE | SH (Ship-to party) | Reçoit la livraison ; son adresse pilote l'expédition et la TVA |
| Destinataire de la facture | RE | BP (Bill-to party) | Reçoit la facture |
| Payeur | RG | PY (Payer) | Paie ; son compte est débité, ses conditions de paiement et son crédit comptent |

Un client simple cumule les quatre. Un groupe peut avoir un siège donneur d'ordre et payeur, et vingt magasins réceptionnaires. Dans la commande, les partenaires sont proposés depuis la fiche du donneur d'ordre et restent modifiables.

## Paramétrage associé

| Activité | Où |
|---|---|
| Groupements et tranches de numéros BP | Composantes multi-applications, Partenaire SAP |
| Groupes de comptes client et sélection de zones | Comptabilité clients (OBD2) |
| Détermination des partenaires : fonctions, schémas, affectation au groupe de comptes | Administration des ventes, Fonctions de base, Détermination des partenaires (VOPAN) |
| Domaines commerciaux communs pour données client et conditions | Administration des ventes, Données de base (VOR1, VOR2) |

Tables : **KNA1** (général), **KNB1** (société), **KNVV** (domaine commercial), **KNVP** (partenaires).`,
        keyPoints: [
          "Le client se crée dans BP : FLCU00 pour la société, FLCU01 pour le domaine commercial.",
          "Données de vente en trois onglets : commandes, expédition, facturation.",
          "Quatre partenaires : donneur d'ordre, réceptionnaire, destinataire de facture, payeur.",
          "Le schéma client, la condition d'expédition et le groupe d'imputation alimentent des déterminations automatiques.",
          "Tables : KNA1, KNB1, KNVV, KNVP.",
        ],
      })
      .exercise({
        title: "Créer un client avec un réceptionnaire distinct",
        level: "debutant",
        min: 35,
        objective: "Créer deux Business Partners liés par une fonction partenaire.",
        context: `Nouveau client d'Atlas Distribution : **Bati Sud SARL**, siège à Agadir. Il commande et paie depuis le siège, mais la marchandise est livrée sur son **dépôt de Tiznit**. Paiement à 30 jours, incoterms CPT, devise MAD.

Domaine commercial 1710 / 10 / 00, société 1710.`,
        steps: [
          "BP : créez l'organisation Bati Sud (Agadir) avec le groupement client.",
          "Ajoutez le rôle FLCU00 : société 1710, compte collectif clients, conditions de paiement.",
          "Ajoutez le rôle FLCU01 : domaine commercial 1710/10/00. Onglet Commandes : devise, schéma client, groupe de clients. Onglet Expédition : condition d'expédition, division de livraison, priorité. Onglet Facturation : incoterms CPT Tiznit, conditions de paiement, groupe d'imputation, classification fiscale.",
          "Créez un second BP « Bati Sud dépôt Tiznit » avec le rôle FLCU01 sur le même domaine commercial (un groupement de réceptionnaire si votre système en a un).",
          "Dans le premier BP, onglet Fonctions partenaires : ajoutez une ligne Réceptionnaire avec le numéro du dépôt.",
          "Vérifiez dans SE16N, table KNVP, les partenaires du donneur d'ordre.",
          "Répondez : quelle adresse servira à calculer la TVA et à choisir l'itinéraire ?",
        ],
        deliverable: "Les deux numéros de BP, le contenu de KNVP et la réponse à la question.",
        solution: `## KNVP pour Bati Sud (donneur d'ordre)

| Fonction | Partenaire |
|---|---|
| AG, donneur d'ordre | Bati Sud Agadir |
| RE, destinataire de facture | Bati Sud Agadir |
| RG, payeur | Bati Sud Agadir |
| WE, réceptionnaire | Bati Sud Agadir |
| WE, réceptionnaire | Bati Sud dépôt Tiznit |

Avec deux réceptionnaires, la commande client ouvrira une fenêtre de **choix** du réceptionnaire. On peut marquer l'un des deux comme valeur par défaut.

## La question

C'est le **réceptionnaire** (Tiznit) qui compte pour l'expédition : zone de transport, itinéraire, et en standard le pays de destination pour la TVA. Le **donneur d'ordre** pilote les prix ; le **payeur** les conditions de paiement et le crédit.

## Erreurs fréquentes

- Créer le dépôt sans le rôle FLCU01 pour le même domaine commercial : impossible de l'affecter comme partenaire.
- Oublier le **groupe d'imputation** : la facture ne trouvera pas de compte de produits.
- Oublier la **condition d'expédition** : pas de poste d'expédition dans la commande.

> Même réflexe que pour MM : un client est créé **par domaine commercial**. « Le client n'est pas créé pour le domaine commercial » est le premier message d'erreur SD que vous rencontrerez.`,
      })
      .quiz({
        title: "Quiz : Business Partner client",
        level: "debutant",
        min: 10,
        objective: "Valider les rôles BP client et les fonctions partenaires.",
        questions: [
          {
            question: "Quel rôle BP porte les données de vente d'un client ?",
            options: ["FLCU00", "FLCU01", "FLVN01", "UKM000"],
            answer: 1,
            explanation: "FLCU01 porte les données par domaine commercial. FLCU00 porte les données comptables par société, FLVN01 les données d'achat d'un fournisseur, UKM000 la gestion du crédit.",
            concept: "Rôles BP client",
          },
          {
            question: "Quelle fonction partenaire détermine l'adresse de livraison ?",
            options: ["Donneur d'ordre", "Réceptionnaire des marchandises", "Destinataire de la facture", "Payeur"],
            answer: 1,
            explanation: "Le réceptionnaire (ship-to) reçoit la marchandise ; son adresse pilote l'expédition. Le donneur d'ordre passe la commande, le destinataire de facture reçoit la facture, le payeur règle.",
            concept: "Fonctions partenaires",
          },
          {
            question: "Dans quel onglet des données de vente trouve-t-on la condition d'expédition ?",
            options: ["Commandes", "Expédition", "Facturation", "Fonctions partenaires"],
            answer: 1,
            explanation: "La condition d'expédition est dans l'onglet Expédition. Elle sert à déterminer le poste d'expédition et l'itinéraire. Les onglets Commandes et Facturation portent d'autres données (prix, paiement).",
            concept: "Données de vente du client",
          },
          {
            question: "Sur quel partenaire porte le contrôle de crédit ?",
            options: ["Le donneur d'ordre", "Le réceptionnaire", "Le destinataire de facture", "Le payeur"],
            answer: 3,
            explanation: "Le payeur est celui dont le compte client est débité : c'est sur lui que portent la limite de crédit et les conditions de paiement. Les autres partenaires ne supportent pas la créance.",
            concept: "Fonctions partenaires",
          },
        ],
      })
      .done(),

    // ───────────── Semaine 5 · Jour 2 ─────────────
    ...day("m7", 5, 2)
      .lesson({
        title: "Les données de vente de l'article et les données communes",
        level: "debutant",
        min: 25,
        objective: "Identifier les champs de la fiche article qui pilotent une vente, et les autres données de base SD.",
        content: `## Les vues Ventes de la fiche article

| Vue | Niveau | Champ | Effet dans la commande |
|---|---|---|---|
| Ventes : org. commerciale 1 | Organisation commerciale, canal | **Division de livraison** | Division proposée dans le poste |
| | | **Unité de vente** | Si différente de l'unité de base (carton de 12 pièces) |
| | | **Classification fiscale** | Détermination de la TVA |
| | | Quantité minimale de commande, de livraison | Contrôles à la saisie |
| | | Statut de vente | Blocage de l'article à la vente |
| Ventes : org. commerciale 2 | Organisation commerciale, canal | **Groupe de types de poste** | Détermination du type de poste (NORM, BANS, LEIS) |
| | | **Groupe d'imputation article** | Détermination du compte de produits |
| | | Groupe de prix article, hiérarchie de produits | Prix et statistiques |
| Ventes : générales, division | Division | **Contrôle de disponibilité** | Déclenche le contrôle de disponibilité |
| | | **Groupe de transport** | Détermination de l'itinéraire |
| | | **Groupe de chargement** | Détermination du poste d'expédition |
| | | Gestion par lots | |

Table : **MVKE** pour les données par organisation commerciale et canal.

## D'où vient chaque donnée d'une commande ?

C'est la question centrale de SD. Une commande se remplit presque seule, à partir de quatre sources :

1. le **client** (partenaires, incoterms, conditions de paiement, condition d'expédition) ;
2. l'**article** (division, groupe de types de poste, poids) ;
3. les **conditions** (prix, remises, taxes) ;
4. le **paramétrage** (type de document, déterminations).

## Les autres données de base SD

| Donnée | Rôle | Transaction |
|---|---|---|
| Info client-article | Référence et désignation de l'article **chez le client**, division et tolérances propres à ce client | VD51, VD52 |
| Conditions de prix | Prix, remises, majorations, taxes | VK11, VK12, VK13 |
| Détermination d'articles | Remplacer un article par un autre à la saisie (substitution, code EAN) | VB11 |
| Listes et exclusions d'articles | Articles autorisés ou interdits pour un client | VB01 |
| Sorties (messages) | Confirmation de commande, bon de livraison, facture | VV11, VV21, VV31 |

L'**info client-article** est précieuse : le client commande avec **sa** référence, SAP retrouve notre article. Il faut que le type de commande l'autorise (case Info client-article dans le type de document de vente).

## Données communes

Pour éviter de saisir les mêmes données dans chaque canal et chaque secteur, on déclare des **canaux et secteurs de référence** (VOR1, VOR2) : les données client, article et conditions du canal 10 valent alors aussi pour le canal 20.

> Phrase de consultant : « Le type de poste est déterminé à partir du type de commande et du groupe de types de poste de l'article. » Vous l'expliquerez en détail au jour 4.`,
        keyPoints: [
          "Vues Ventes 1 et 2 : par organisation commerciale et canal ; vue générale : par division.",
          "Groupe de types de poste, groupe de chargement, groupe de transport et contrôle de disponibilité pilotent des déterminations.",
          "Une commande se remplit à partir du client, de l'article, des conditions et du paramétrage.",
          "Info client-article (VD51) : le client commande avec sa propre référence.",
          "Canaux et secteurs de référence : partager les données de base.",
        ],
      })
      .exercise({
        title: "Retrouver l'origine de chaque champ d'une commande",
        level: "debutant",
        min: 30,
        objective: "Pour dix champs d'une commande client, identifier la donnée de base d'origine.",
        context: `Un vendeur d'Atlas Distribution vous montre une commande client et demande : « Pourquoi SAP a-t-il mis ces valeurs ? Je n'ai saisi que le client, l'article et la quantité. »

Champs à expliquer : division du poste, incoterms, conditions de paiement, prix unitaire, devise, poste d'expédition, type de poste, réceptionnaire, poids, TVA.`,
        steps: [
          "Pour chaque champ, indiquez la source : client, article, condition ou paramétrage.",
          "Précisez l'onglet ou la vue où se trouve la donnée.",
          "Indiquez pour trois champs ce qui se passerait si la donnée de base manquait.",
          "Si vous avez un système : créez une info client-article (VD51) pour Bati Sud avec la référence client « BS-DJ16 » pour votre disjoncteur.",
          "Créez une commande (VA01, type OR) en saisissant la référence client dans la colonne Article client.",
        ],
        deliverable: "Un tableau à trois colonnes : champ, source, emplacement dans la donnée de base.",
        solution: `## Corrigé

| Champ | Source | Emplacement |
|---|---|---|
| Division du poste | Info client-article, sinon client, sinon article | Info client-article ; client, onglet Expédition ; article, vue Ventes org. comm. 1 |
| Incoterms | Client | Onglet Facturation |
| Conditions de paiement | Client (payeur) | Onglet Facturation |
| Prix unitaire | Conditions | Fiche de condition PR00 ou PPR0 (VK11) |
| Devise | Client | Onglet Commandes |
| Poste d'expédition | Paramétrage | Déterminé par condition d'expédition (client), groupe de chargement (article) et division |
| Type de poste | Paramétrage | Déterminé par type de commande et groupe de types de poste (article) |
| Réceptionnaire | Client | Onglet Fonctions partenaires |
| Poids | Article | Vue Données de base 1 |
| TVA | Conditions | Fiche de condition de taxe, selon pays et classifications fiscales client et article |

## Si la donnée manque

- **Division** absente partout : le poste est incomplet, pas de livraison possible.
- **Prix** absent : message « Condition PR00 manquante », le document est incomplet pour la facturation.
- **Groupe de chargement** absent : aucun poste d'expédition déterminé, pas de livraison.

## L'ordre de recherche de la division

SAP cherche la division de livraison dans cet ordre : **info client-article**, puis **fiche du réceptionnaire**, puis **fiche article**. C'est une question d'entretien classique.

> Quand un utilisateur dit « SAP a mis une mauvaise valeur », la réponse est presque toujours dans une donnée de base. Savoir remonter à la source est la compétence de support numéro un.`,
      })
      .quiz({
        title: "Quiz : données de vente",
        level: "debutant",
        min: 10,
        objective: "Valider l'origine des données d'une commande client.",
        questions: [
          {
            question: "Dans quel ordre SAP cherche-t-il la division de livraison d'un poste de commande ?",
            options: ["Article, client, info client-article", "Info client-article, client (réceptionnaire), article", "Client, article, info client-article", "Type de commande, article, client"],
            answer: 1,
            explanation: "L'ordre est : info client-article, puis fiche du réceptionnaire, puis fiche article. Le type de commande ne fournit pas de division.",
            concept: "Détermination de la division de livraison",
          },
          {
            question: "Quel champ de la fiche article sert à déterminer le type de poste ?",
            options: ["Le groupe de chargement", "Le groupe de types de poste", "Le groupe de transport", "Le groupe de marchandises"],
            answer: 1,
            explanation: "Le groupe de types de poste (vue Ventes org. commerciale 2) est combiné au type de commande. Le groupe de chargement sert au poste d'expédition, le groupe de transport à l'itinéraire, le groupe de marchandises aux achats.",
            concept: "Groupe de types de poste",
          },
          {
            question: "À quoi sert l'info client-article ?",
            options: ["À fixer le prix du client", "À enregistrer la référence de l'article chez le client", "À bloquer un client", "À définir la limite de crédit"],
            answer: 1,
            explanation: "L'info client-article porte la référence et la désignation propres au client, et éventuellement une division et des tolérances. Le prix vient des conditions, le crédit de la gestion du crédit.",
            concept: "Info client-article",
          },
          {
            question: "Quelle transaction crée une condition de prix de vente ?",
            options: ["VA01", "VK11", "VD51", "ME11"],
            answer: 1,
            explanation: "VK11 crée une fiche de condition SD. VA01 crée une commande, VD51 une info client-article, ME11 une fiche infos-achats (MM).",
            concept: "Conditions de prix (VK11)",
          },
        ],
      })
      .done(),

    // ───────────── Semaine 5 · Jour 3 ─────────────
    ...day("m7", 5, 3)
      .lesson({
        title: "La commande client",
        level: "debutant",
        min: 30,
        objective: "Créer une commande client, lire sa structure à trois niveaux et suivre le flux de documents.",
        content: `## Les documents de vente

Tous se créent avec la même logique (01 créer, 02 modifier, 03 afficher) :

| Document | Type standard | Transaction |
|---|---|---|
| Demande d'offre | IN | VA11 |
| Offre | QT | VA21 |
| Commande standard | OR (TA en allemand) | VA01 |
| Vente au comptant | CS | VA01 |
| Commande urgente | RO | VA01 |
| Contrat | CQ, WK1 | VA41 |
| Programme de livraison | LZ | VA31 |
| Retour | RE | VA01 |
| Demande d'avoir, de note de débit | CR, DR | VA01 |

En Fiori : Gérer les commandes client, Créer une commande client.

## La structure à trois niveaux

| Niveau | Contenu | Table |
|---|---|---|
| **En-tête** | Donneur d'ordre, domaine commercial, numéro de commande du client, incoterms, conditions de paiement | VBAK |
| **Poste** | Article, quantité, division, type de poste, prix | VBAP |
| **Échéance** | Date de livraison et quantité confirmée | VBEP |

Les partenaires sont dans **VBPA**, les données commerciales dans **VBKD**, le flux de documents dans **VBFA**.

Chaque niveau a son objet de contrôle : le **type de document** pour l'en-tête, le **type de poste** pour le poste, le **type d'échéance** pour l'échéance. Ces trois objets sont le cœur du paramétrage des ventes.

## Créer une commande dans VA01

1. Type de commande **OR**, domaine commercial.
2. **Donneur d'ordre**, **numéro de commande client** (référence du client, souvent obligatoire).
3. **Date de livraison souhaitée**.
4. Postes : article, quantité.
5. Entrée : SAP détermine partenaires, division, type de poste, prix, taxes, poste d'expédition, itinéraire, et lance le **contrôle de disponibilité**.
6. Vérifier : onglet **Conditions** (prix), onglet **Échéances** (dates confirmées), menu Traiter, **Journal des données incomplètes**.
7. Enregistrer.

## Ce que fait SAP à votre place

- **Détermination des partenaires** depuis la fiche du donneur d'ordre.
- **Tarification** : recherche des conditions valides.
- **Contrôle de disponibilité** (ATP) et **ordonnancement** : peut-on livrer à la date demandée ? Sinon, date confirmée plus tardive.
- **Transfert des besoins** au MRP : la commande devient un besoin dans MD04.
- **Détermination du poste d'expédition et de l'itinéraire**.
- **Contrôle de crédit**, si actif.

## Créer avec référence

Une commande peut être créée **en référence** à une offre ou à un contrat (bouton Créer avec référence). Les données sont copiées, et le document d'origine est mis à jour (quantité déjà commandée). C'est le **contrôle de copie** qui autorise et règle cette reprise.

## Le flux de documents

Dans tout document SD, le bouton **Flux de documents** affiche la chaîne : offre, commande, livraison, sortie de marchandises, facture, pièce comptable, avec le statut de chacun. C'est l'outil d'analyse numéro un en SD.

## Les statuts

Chaque poste a des statuts : **livraison** (non livré, partiellement, entièrement), **facturation**, **rejet**, **incomplétude**, **crédit**. Listes : **VA05** commandes, **V.02** commandes incomplètes, **V.15** reliquats.

## Blocages

Un **blocage de livraison** ou de **facturation** peut être posé en en-tête ou sur le poste. Un **motif de rejet** sur un poste le clôture sans le supprimer.`,
        keyPoints: [
          "Trois niveaux : en-tête (VBAK), poste (VBAP), échéance (VBEP).",
          "Trois objets de contrôle : type de document, type de poste, type d'échéance.",
          "À l'Entrée, SAP détermine partenaires, prix, disponibilité, poste d'expédition.",
          "Le flux de documents montre toute la chaîne et ses statuts.",
          "Le journal des données incomplètes liste ce qui empêche la suite.",
        ],
      })
      .exercise({
        title: "Créer une offre puis une commande avec référence",
        level: "debutant",
        min: 35,
        objective: "Dérouler l'avant-vente et la commande, et lire le flux de documents.",
        context: `Bati Sud demande un prix pour **150 Disjoncteurs 16A**. Vous lui faites une offre à 70 MAD, valable 30 jours. Il commande finalement **100 pièces**, livraison à Tiznit dans 5 jours, sous sa référence de commande **BS-4500123**.

Prérequis : une condition de prix à 70 MAD pour l'article (VK11, type PR00 ou PPR0 selon votre système) et du stock.`,
        steps: [
          "VA21 : créez une offre QT pour Bati Sud, 150 pièces, avec date de fin de validité à J+30.",
          "VA01, type OR : bouton Créer avec référence, onglet Offre, saisissez le numéro de l'offre. Choisissez Sélection de postes et ramenez la quantité à 100.",
          "Renseignez le numéro de commande client BS-4500123 et la date de livraison souhaitée à J+5.",
          "Choisissez le réceptionnaire Tiznit dans la fenêtre de sélection.",
          "Contrôlez l'onglet Conditions du poste (prix, TVA) et l'onglet Échéances (quantité confirmée, date).",
          "Ouvrez le journal des données incomplètes. Enregistrez.",
          "Affichez le flux de documents depuis la commande, puis le statut de l'offre dans VA23.",
          "Dans MD04, affichez l'article : repérez la commande client.",
        ],
        deliverable: "Les numéros de l'offre et de la commande, une capture ou description du flux de documents, et le statut de l'offre.",
        solution: `## Constats attendus

- **Flux de documents** : Offre (statut « En cours »), puis Commande standard (statut « Ouvert »).
- **Offre** : statut de référence **partiellement référencée** : 100 sur 150 ont été commandées, 50 restent ouvertes jusqu'à la date de validité.
- **Échéances** : une ligne à la date souhaitée, avec la quantité confirmée de 100 si le stock est suffisant. Sinon, deux lignes : la date souhaitée avec quantité confirmée zéro, et la date réellement possible.
- **MD04** : une ligne « Commande client » de −100 à la date de mise à disposition de l'article. La commande est devenue un **besoin** pour le MRP.

## Lecture de l'onglet Conditions

| Ligne | Valeur |
|---|---|
| Prix (PR00 ou PPR0) | 70,00 MAD par pièce, soit 7 000 |
| Valeur nette | 7 000 |
| TVA collectée 20 % | 1 400 |
| Total | 8 400 |
| Coût interne (VPRS) | 45 par pièce, statistique |

La ligne **VPRS** reprend le prix de valorisation de l'article : elle sert à calculer la marge, sans être facturée.

## Si quelque chose bloque

- « Aucun poste d'expédition déterminé » : condition d'expédition du réceptionnaire, groupe de chargement de l'article ou paramétrage manquant.
- Quantité confirmée zéro : pas de stock disponible ; faites une entrée de stock (MIGO 561 en entraînement) ou regardez MD04.
- « Condition PR00 manquante » : créez la fiche de condition ou vérifiez ses dates.

> Gardez cette commande : vous la livrerez et la facturerez en semaines 6 et 7.`,
      })
      .quiz({
        title: "Quiz : commande client",
        level: "debutant",
        min: 10,
        objective: "Valider la structure et les fonctions automatiques de la commande.",
        questions: [
          {
            question: "Dans quelle table trouve-t-on les postes d'une commande client ?",
            options: ["VBAK", "VBAP", "VBEP", "VBFA"],
            answer: 1,
            explanation: "VBAP contient les postes. VBAK contient les en-têtes, VBEP les échéances, VBFA le flux de documents.",
            concept: "Tables des documents de vente",
          },
          {
            question: "À quel niveau de la commande trouve-t-on la date de livraison et la quantité confirmée ?",
            options: ["En-tête", "Poste", "Échéance", "Partenaire"],
            answer: 2,
            explanation: "Les dates et quantités confirmées sont au niveau de l'échéance. L'en-tête porte les données valables pour tout le document, le poste l'article et la quantité commandée.",
            concept: "Structure de la commande client",
          },
          {
            question: "Quel outil montre la chaîne offre, commande, livraison, facture ?",
            options: ["Le journal des données incomplètes", "Le flux de documents", "L'onglet Conditions", "La transaction MD04"],
            answer: 1,
            explanation: "Le flux de documents affiche les documents liés et leur statut. Le journal des données incomplètes liste les champs manquants, l'onglet Conditions le prix, MD04 les besoins et stocks.",
            concept: "Flux de documents",
          },
          {
            question: "Que représente la condition VPRS dans une commande ?",
            options: ["Le prix de vente", "La TVA", "Le coût interne de l'article, à titre statistique", "La remise client"],
            answer: 2,
            explanation: "VPRS reprend le prix de valorisation de la fiche article pour calculer la marge. Elle est statistique : elle n'entre pas dans le montant facturé.",
            concept: "Condition de coût VPRS",
          },
        ],
      })
      .done(),

    // ───────────── Semaine 5 · Jour 4 ─────────────
    ...day("m7", 5, 4)
      .lesson({
        title: "Types de documents de vente, types de poste et types d'échéance",
        level: "intermediaire",
        min: 35,
        objective: "Paramétrer les trois objets de contrôle d'un document de vente et leurs déterminations.",
        content: `## Trois niveaux, trois objets

| Niveau | Objet | T-code | Exemple |
|---|---|---|---|
| En-tête | Type de document de vente | VOV8 | OR |
| Poste | Type de poste | VOV7 | TAN |
| Échéance | Type d'échéance | VOV6 | CP |

Chemin : SPRO, **Administration des ventes, Ventes, Documents de vente**.

## Le type de document de vente (VOV8)

Il contrôle notamment :

- la **catégorie** du document (A demande d'offre, B offre, C commande, H retour, K avoir) ;
- la **tranche de numéros** et l'incrément des postes ;
- le **blocage** éventuel (livraison, facturation) dès la création ;
- le **type de livraison** proposé (LF) et la **condition d'expédition** forcée ;
- le **type de facture** proposé : relatif à la livraison (F2) ou à la commande ;
- le **schéma de document**, qui sert à déterminer le schéma de calcul des prix ;
- la **limite de crédit** : type de contrôle ;
- l'usage de l'**info client-article**, le contrôle du numéro de commande client en double, la date de livraison proposée ;
- le **schéma d'incomplétude** et la **détermination des partenaires**.

Puis on **autorise** le type pour les domaines commerciaux (Affecter les domaines commerciaux aux types de documents de vente).

## Le type de poste (VOV7)

| Type | Usage |
|---|---|
| TAN | Poste standard : livré et facturé |
| TANN | Poste gratuit |
| TAD | Service |
| TAS | Vente par tiers |
| TAB | Achat sur commande individuelle |
| TAK | Fabrication à la commande |
| REN | Poste de retour |
| AGN | Poste d'offre |
| G2N, L2N | Poste d'avoir, de note de débit |

Il contrôle : la **pertinence pour la facturation** (A : selon livraison ; B : selon commande ; C, D : selon commande pour avoirs), si le poste est **pertinent pour la tarification**, si des **échéances sont autorisées**, le **code de stock spécial**, la détermination du coût, l'incomplétude, les partenaires.

### La détermination du type de poste (VOV4)

**Type de document** + **groupe de types de poste** (article) + **utilisation** + **type du poste supérieur** = **type de poste proposé** (et jusqu'à trois alternatives saisissables à la main).

| Type doc. | Groupe | Utilisation | Poste sup. | Résultat |
|---|---|---|---|---|
| OR | NORM | | | TAN |
| OR | NORM | | TAN | TANN (poste gratuit lié) |
| OR | BANS | | | TAS |
| OR | LEIS | | | TAD |
| RE | NORM | | | REN |

## Le type d'échéance (VOV6)

| Type | Usage |
|---|---|
| CP | MRP déterministe : besoin transféré, contrôle de disponibilité, livraison |
| CN | Pas de planification |
| CV | Planification sur consommation |
| CS | Vente par tiers : crée une demande d'achat |
| DN | Retour |
| BN, BP | Offre |

Il contrôle : le **code mouvement** de la sortie de marchandises (601 ; 651 pour un retour), la **pertinence pour la livraison**, le **transfert des besoins**, le **contrôle de disponibilité**, et pour CS le type de demande d'achat, de poste et d'imputation.

### La détermination du type d'échéance (VOV5)

**Type de poste** + **type de MRP** de l'article = **type d'échéance**. Exemple : TAN + PD donne CP ; TAN + ND donne CN ; TAS donne CS.

## Créer ZOR en pratique

1. VOV8 : copier OR en ZOR. SAP propose de copier les entrées dépendantes (détermination des types de poste, contrôle de copie).
2. Ajuster les contrôles, par exemple un blocage de livraison par défaut.
3. Autoriser ZOR pour le domaine commercial.
4. Vérifier VOV4 pour ZOR.
5. Vérifier le contrôle de copie : offre QT vers ZOR, ZOR vers livraison LF, vers facture F2.
6. Affecter le schéma de calcul (OVKK) au schéma de document de ZOR.

> Question d'entretien classique : « Comment le type de poste est-il déterminé ? » Répondez avec les quatre critères, puis donnez l'exemple OR + NORM = TAN.`,
        keyPoints: [
          "VOV8 type de document, VOV7 type de poste, VOV6 type d'échéance.",
          "Type de poste = type de document + groupe de types de poste + utilisation + type du poste supérieur (VOV4).",
          "Type d'échéance = type de poste + type de MRP (VOV5).",
          "Le type de poste décide de la pertinence pour la facturation ; le type d'échéance du code mouvement et de la pertinence pour la livraison.",
          "On copie OR en ZOR avec les entrées dépendantes, puis on l'autorise pour le domaine commercial.",
        ],
      })
      .exercise({
        title: "Paramétrer un type de commande et un poste gratuit",
        level: "intermediaire",
        min: 40,
        objective: "Créer ZOR, vérifier ses déterminations et expliquer l'apparition d'un poste gratuit.",
        context: `Atlas Distribution veut un type de commande **ZOR « Commande professionnels »** :

- numérotation propre ;
- le numéro de commande client doit être contrôlé : avertissement en cas de doublon ;
- les échantillons gratuits doivent être possibles : un poste gratuit rattaché à un poste payant.`,
        steps: [
          "VOV8 : copiez OR en ZOR avec les entrées dépendantes. Changez la désignation et la tranche de numéros.",
          "Dans ZOR, activez le contrôle du numéro de commande client (zone Vérif. n° cde d'achat).",
          "Autorisez ZOR pour votre domaine commercial.",
          "VOV4 : vérifiez les lignes ZOR + NORM (résultat TAN) et ZOR + NORM + poste supérieur TAN (résultat TANN).",
          "VOV7 : comparez TAN et TANN. Relevez la pertinence pour la facturation et la case Tarification.",
          "VOV5 : relevez le type d'échéance pour TAN + PD et pour TANN + PD.",
          "VA01, type ZOR : créez un poste 10 de 100 pièces, puis un poste 20 de 5 pièces du même article en saisissant 10 dans la colonne Poste supérieur.",
          "Relevez le type de poste et le prix du poste 20.",
        ],
        deliverable: "Un tableau comparatif TAN / TANN et l'explication en 3 lignes du comportement du poste 20.",
        solution: `## Comparatif

| Contrôle | TAN | TANN |
|---|---|---|
| Pertinence pour la facturation | A (selon la livraison) | A (selon la livraison) |
| Tarification | X (tarification standard) | B (poste gratuit : remise de 100 %) |
| Échéances autorisées | Oui | Oui |
| Type d'échéance avec MRP PD | CP | CP |

## Le poste 20

Le poste 20 a un **poste supérieur** (10) de type TAN. La détermination VOV4 trouve la ligne ZOR + NORM + (utilisation vide) + TAN, qui donne **TANN**. TANN a la tarification « B » : le schéma de calcul applique la condition **R100** (remise de 100 %), donc la valeur nette est **zéro**. Le poste est livré normalement (type d'échéance CP) et apparaît sur la facture à zéro.

## Points d'attention

- Si le poste 20 reste en TAN : la ligne VOV4 avec poste supérieur manque, probablement parce que la copie a été faite sans les entrées dépendantes.
- Le coût du poste gratuit existe bien : à la sortie de marchandises, le coût des ventes est comptabilisé. La gratuité a un prix pour l'entreprise.
- Pour automatiser « 10 achetés, 1 offert », SAP propose la fonction **remise en nature** (free goods, VBN1), qui crée le poste gratuit toute seule.

> Savoir lire VOV4 et VOV5 permet d'expliquer n'importe quel comportement de poste. Quand un poste « ne se livre pas » ou « ne se facture pas », regardez son type de poste puis son type d'échéance.`,
        tips: ["Dessinez sur une feuille les deux formules de détermination. Vous devez pouvoir les réciter sans hésiter."],
      })
      .quiz({
        title: "Quiz : types de documents, de poste et d'échéance",
        level: "intermediaire",
        min: 10,
        objective: "Valider les objets de contrôle des documents de vente.",
        questions: [
          {
            question: "Quels critères déterminent le type de poste dans une commande client ?",
            options: ["Type de document, groupe de types de poste, utilisation, type du poste supérieur", "Type de document, division, client, article", "Type de poste d'achat, type de MRP", "Domaine commercial, condition d'expédition, groupe de chargement"],
            answer: 0,
            explanation: "La détermination VOV4 combine le type de document, le groupe de types de poste de l'article, l'utilisation et le type du poste supérieur. La dernière proposition décrit la détermination du poste d'expédition.",
            concept: "Détermination du type de poste",
          },
          {
            question: "Quels critères déterminent le type d'échéance ?",
            options: ["Type de document et client", "Type de poste et type de MRP de l'article", "Division et magasin", "Type de livraison et itinéraire"],
            answer: 1,
            explanation: "La détermination VOV5 combine le type de poste et le type de MRP de l'article. Les autres critères n'interviennent pas.",
            concept: "Détermination du type d'échéance",
          },
          {
            question: "Quel objet contrôle le code mouvement de la sortie de marchandises (601) ?",
            options: ["Le type de document de vente", "Le type de poste", "Le type d'échéance", "Le type de facture"],
            answer: 2,
            explanation: "Le code mouvement est défini dans le type d'échéance (VOV6). Le type de document et le type de poste contrôlent d'autres aspects ; le type de facture intervient après la sortie de marchandises.",
            concept: "Type d'échéance",
          },
          {
            question: "Quel type de poste standard correspond à un poste gratuit ?",
            options: ["TAN", "TANN", "TAS", "REN"],
            answer: 1,
            explanation: "TANN est le poste gratuit. TAN est le poste standard, TAS le poste de vente par tiers, REN le poste de retour.",
            concept: "Types de poste",
          },
        ],
      })
      .done(),

    // ───────────── Semaine 5 · Jour 5 ─────────────
    ...day("m7", 5, 5)
      .lesson({
        title: "Contrôle de copie, incomplétude et contrôle de disponibilité",
        level: "intermediaire",
        min: 30,
        objective: "Expliquer trois fonctions de base : le contrôle de copie, le schéma d'incomplétude et le contrôle de disponibilité (ATP).",
        content: `## Le contrôle de copie

Le **contrôle de copie** (Copy Control) dit **quel document peut être créé à partir de quel autre**, et **ce qui est copié**.

| Flux | T-code |
|---|---|
| Document de vente vers document de vente (offre vers commande) | VTAA |
| Document de vente vers livraison | VTLA |
| Document de vente vers facture | VTFA |
| Livraison vers facture | VTFL |
| Facture vers document de vente (retour, avoir) | VTAF |
| Facture vers facture (annulation) | VTFF |

Il se règle à **trois niveaux** : en-tête, poste (par type de poste), échéance. Pour chaque combinaison :

- des **routines de reprise de données** (quelles zones sont copiées) ;
- des **conditions de copie** (par exemple : même donneur d'ordre, document non rejeté) ;
- la **mise à jour du flux de documents** ;
- la **règle de quantité** (positive, négative) et, vers la facture, la **quantité à facturer** et le **type de détermination des prix** (reprendre les prix ou les recalculer).

Si la combinaison n'existe pas, le message est : « La copie du type X vers le type Y n'est pas prévue ». Après la création d'un type de document Z, c'est l'oubli le plus fréquent.

## L'incomplétude

Le **schéma d'incomplétude** (Incompletion Procedure, **OVA2**) liste les **champs indispensables** d'un document. Si l'un d'eux est vide, le document est **incomplet**.

Chaque champ est lié à un **groupe de statuts** (**OVA0**) qui décide de ce qui est bloqué : la sauvegarde du document, la **livraison**, la **facturation**, la **tarification**.

Exemple : numéro de commande client manquant, statut bloquant la livraison. La commande se sauvegarde, mais la livraison est refusée tant que le champ est vide.

Des schémas existent pour l'en-tête, le poste, l'échéance, les partenaires, l'activité commerciale, la livraison. On les affecte dans **VUA2** (types de document), **VUP2** (types de poste), **VUE2** (types d'échéance).

Liste des documents incomplets : **V.02**.

## Le contrôle de disponibilité (ATP)

À la saisie, SAP répond à la question : **peut-on livrer cette quantité à la date demandée ?**

**Quantité ATP** (Available-to-Promise) = stock + entrées prévues − sorties prévues.

### Deux conditions préalables

1. Dans le **type d'échéance** : cases **Contrôle de disponibilité** et **Transfert des besoins**.
2. Dans la fiche article, vue Ventes générales ou MRP 3 : le **groupe de contrôle** (**01** besoins journaliers, **02** besoins individuels).

### La règle de contrôle

Dans **OVZ9**, pour chaque couple groupe de contrôle et **règle de contrôle** (A pour la commande, B pour la livraison), on choisit ce qui est pris en compte :

| Stocks | Entrées et sorties |
|---|---|
| Stock de sécurité, en transit, en contrôle qualité, bloqué | Commandes d'achat, demandes d'achat, ordres planifiés, ordres de fabrication, réservations, besoins de vente, livraisons |

Et si l'on tient compte du **délai de réapprovisionnement**.

### L'ordonnancement à rebours

SAP part de la date de livraison souhaitée et remonte : **délai de transit** (itinéraire), **délai de chargement** et **délai de préparation** (poste d'expédition). Il obtient la **date de mise à disposition de l'article**, et vérifie l'ATP à cette date. Si le stock manque, il **ordonnance en avant** depuis la première date possible.

### Le résultat à l'écran

Trois propositions : **livraison unique** à la date demandée (si possible), **livraison complète** à une date plus tardive, ou **proposition de livraison** en plusieurs fois.

### Dans S/4HANA

Le contrôle classique reste disponible. S/4HANA ajoute l'**ATP avancé** (aATP) : allocation de produits, contrôle basé sur des règles de substitution, traitement des reliquats (BOP). Citez-le, sans en faire votre priorité de débutant.

Paramétrage : SPRO, Administration des ventes, Fonctions de base, **Contrôle de disponibilité et transfert des besoins**.`,
        keyPoints: [
          "Contrôle de copie : VTAA, VTLA, VTFA, VTFL ; à trois niveaux, avec routines et conditions.",
          "Incomplétude : schéma (OVA2) et groupe de statuts (OVA0) qui bloque livraison ou facturation.",
          "ATP = stock + entrées prévues − sorties prévues, à la date de mise à disposition.",
          "Prérequis ATP : type d'échéance et groupe de contrôle de l'article ; règle dans OVZ9.",
          "Ordonnancement à rebours avec délais de transit, de chargement et de préparation.",
        ],
      })
      .exercise({
        kind: "simulation",
        title: "Trois tickets de support SD à diagnostiquer",
        level: "intermediaire",
        min: 40,
        objective: "Diagnostiquer trois incidents typiques et formuler une réponse professionnelle à l'utilisateur.",
        context: `## Vous êtes au support SD d'Atlas Distribution

**Ticket 1.** « Depuis ce matin, impossible de créer une commande ZOR à partir d'une offre QT. Message : la copie n'est pas prévue. Avec OR, ça marche. »

**Ticket 2.** « Ma commande est enregistrée, mais le magasin ne peut pas créer la livraison. Il dit qu'elle est incomplète. Je ne vois pas ce qui manque. »

**Ticket 3.** « J'ai 500 pièces en stock d'après MMBE, et SAP ne me confirme que 200 pour demain sur ma commande. C'est un bug. »`,
        steps: [
          "Pour chaque ticket, formulez l'hypothèse la plus probable.",
          "Indiquez la transaction de vérification.",
          "Indiquez la correction : est-ce une action utilisateur, une donnée de base ou du paramétrage ?",
          "Rédigez la réponse à l'utilisateur, en 3 à 4 lignes, sans jargon inutile.",
          "Pour le ticket 3, détaillez le calcul de l'ATP avec un exemple chiffré plausible.",
        ],
        deliverable: "Trois fiches : hypothèse, vérification, correction, réponse à l'utilisateur.",
        solution: `## Ticket 1 : copie non prévue

- **Hypothèse** : le contrôle de copie QT vers ZOR n'existe pas. ZOR a été créé récemment sans cette entrée.
- **Vérification** : VTAA, chercher la ligne cible ZOR, source QT.
- **Correction** : paramétrage. Copier l'entrée QT vers OR en QT vers ZOR, avec ses niveaux poste et échéance. Transport vers la production.
- **Réponse** : « Le type ZOR n'était pas encore autorisé à reprendre les offres. Nous corrigeons le paramétrage ; il sera en production demain matin après les tests. D'ici là, vous pouvez créer la commande ZOR sans référence, ou utiliser OR. »

## Ticket 2 : commande incomplète

- **Hypothèse** : un champ du schéma d'incomplétude est vide, avec un statut qui bloque la livraison. Souvent le numéro de commande client, les incoterms ou le poids.
- **Vérification** : VA02, menu Traiter, Journal des données incomplètes ; ou V.02.
- **Correction** : action utilisateur. Compléter le champ.
- **Réponse** : « Il manque le numéro de commande du client dans l'en-tête. Dans VA02, le menu Traiter, Journal des données incomplètes vous amène directement au champ. Dès qu'il est rempli, le magasin pourra livrer. »

## Ticket 3 : quantité confirmée inférieure au stock

- **Hypothèse** : ce n'est pas un bug. Le stock est déjà **promis** à d'autres commandes ou livraisons. MMBE montre le stock physique, pas le disponible.
- **Vérification** : dans la commande, bouton Contrôle de disponibilité ; transaction **CO09** (synthèse de disponibilité) ; MD04.
- **Exemple** : stock 500 ; livraisons déjà créées 180 ; autres commandes confirmées pour demain 120 ; ATP = 500 − 180 − 120 = **200**.
- **Correction** : aucune. Options métier : attendre la prochaine réception, ou faire arbitrer la priorité par le responsable des ventes (replanification, V_V2).
- **Réponse** : « Le stock physique est bien de 500, mais 300 pièces sont déjà réservées pour d'autres commandes et livraisons. Il reste 200 disponibles pour demain. Les 300 restantes seront confirmées à la date de la prochaine réception, visible dans l'onglet Échéances. Si votre client est prioritaire, votre responsable peut demander un arbitrage. »

> Un bon ticket se clôt en trois temps : ce qui se passe, pourquoi, ce que l'utilisateur peut faire maintenant.`,
        tips: ["Ne dites jamais « c'est le standard » à un utilisateur. Expliquez la règle de gestion derrière le comportement."],
      })
      .quiz({
        title: "Quiz : copie, incomplétude, disponibilité",
        level: "intermediaire",
        min: 10,
        objective: "Valider trois fonctions de base des ventes.",
        questions: [
          {
            question: "Quelle transaction règle le contrôle de copie d'une commande client vers une livraison ?",
            options: ["VTAA", "VTLA", "VTFL", "VTFA"],
            answer: 1,
            explanation: "VTLA règle la copie document de vente vers livraison. VTAA règle vente vers vente, VTFL livraison vers facture, VTFA vente vers facture.",
            concept: "Contrôle de copie",
          },
          {
            question: "Qu'est-ce qui décide qu'un champ manquant bloque la livraison mais pas la sauvegarde ?",
            options: ["Le type de document", "Le groupe de statuts du schéma d'incomplétude", "La règle de contrôle ATP", "Le contrôle de copie"],
            answer: 1,
            explanation: "Le groupe de statuts (OVA0) associé au champ dans le schéma d'incomplétude définit ce qui est bloqué. Le type de document ne fait que porter le schéma ; l'ATP et le contrôle de copie n'ont pas ce rôle.",
            concept: "Schéma d'incomplétude",
          },
          {
            question: "Comment se calcule la quantité ATP ?",
            options: ["Stock physique uniquement", "Stock + entrées prévues − sorties prévues", "Stock de sécurité + commandes d'achat", "Quantité commandée − quantité livrée"],
            answer: 1,
            explanation: "L'ATP tient compte du stock, des entrées prévues et des sorties déjà promises, selon la règle de contrôle. Le stock physique seul ignore les réservations des autres commandes.",
            concept: "Contrôle de disponibilité (ATP)",
          },
          {
            question: "Quelles conditions faut-il pour qu'un contrôle de disponibilité ait lieu ?",
            options: ["Un groupe de contrôle dans la fiche article et un type d'échéance qui l'active", "Un répertoire des sources obligatoire", "Une stratégie de libération", "Une fiche infos-achats"],
            answer: 0,
            explanation: "Il faut le groupe de contrôle de disponibilité dans la fiche article et l'activation dans le type d'échéance. Les autres éléments relèvent de MM.",
            concept: "Contrôle de disponibilité (ATP)",
          },
        ],
      })
      .done(),
  ],
  useCases: [
    {
      id: "m7-uc1",
      moduleId: "m7",
      title: "Un type de commande par besoin : la dérive",
      client: "Négoce de matériaux, 15 agences",
      situation: "Après dix ans, le système compte 47 types de commande Z. Les vendeurs choisissent au hasard, les statistiques sont inexploitables.",
      challenge: "Rationaliser sans perturber les agences ni perdre l'historique.",
      approach: [
        "Extraire les volumes par type de commande sur 12 mois : 6 types portent 95 % des commandes.",
        "Comparer les paramétrages : beaucoup de types Z sont des copies strictes de OR.",
        "Remplacer les distinctions par des attributs : motif de commande, groupe de clients.",
        "Bloquer à la création les types inutiles, sans les supprimer, pour préserver l'historique.",
      ],
      outcome: "8 types de commande actifs, saisie plus rapide, statistiques par motif de commande.",
      lesson: "On crée un type de document quand le processus diffère, pas pour faire une statistique.",
    },
    {
      id: "m7-uc2",
      moduleId: "m7",
      title: "Promesses de livraison non tenues",
      client: "Fabricant de mobilier vendant aux enseignes",
      situation: "Les vendeurs promettent des dates au téléphone, sans regarder SAP. Un tiers des commandes est livré en retard.",
      challenge: "Rendre la date confirmée par SAP fiable pour que les vendeurs l'utilisent.",
      approach: [
        "Vérifier la règle de contrôle : elle incluait les ordres planifiés non fermes, d'où des confirmations trop optimistes.",
        "Corriger les délais de transit et de préparation, restés aux valeurs par défaut.",
        "Activer le délai de réapprovisionnement réaliste par article.",
        "Former les vendeurs à lire l'onglet Échéances et à annoncer la date confirmée.",
      ],
      outcome: "Taux de livraison à la date confirmée passé de 67 % à 92 %.",
      lesson: "Un contrôle de disponibilité n'est utile que si ses paramètres et ses délais reflètent la réalité.",
    },
  ],
  glossary: [
    { term: "Order-to-Cash (O2C)", definition: "Cycle de vente complet, de la commande client à l'encaissement.", moduleId: "m7" },
    { term: "Donneur d'ordre (Sold-to party)", definition: "Partenaire qui passe la commande ; ses données pilotent les prix.", moduleId: "m7" },
    { term: "Réceptionnaire (Ship-to party)", definition: "Partenaire qui reçoit la marchandise ; son adresse pilote l'expédition.", moduleId: "m7" },
    { term: "Payeur (Payer)", definition: "Partenaire qui règle la facture ; son compte client est débité.", moduleId: "m7" },
    { term: "Commande client (Sales Order)", definition: "Document de vente qui enregistre l'engagement de livrer un client à un prix et une date.", moduleId: "m7" },
    { term: "Type de document de vente", definition: "Clé (OR, QT, RE) qui contrôle l'en-tête d'un document de vente. Paramétrage VOV8.", moduleId: "m7" },
    { term: "Type de poste (ventes)", definition: "Clé (TAN, TANN, TAS) qui contrôle le comportement d'un poste. Paramétrage VOV7.", moduleId: "m7" },
    { term: "Type d'échéance", definition: "Clé (CP, CN, CS) qui contrôle la livraison, le transfert des besoins et le code mouvement. Paramétrage VOV6.", moduleId: "m7" },
    { term: "Contrôle de copie", definition: "Paramétrage qui autorise la création d'un document à partir d'un autre et règle les données copiées.", moduleId: "m7" },
    { term: "Schéma d'incomplétude", definition: "Liste des champs obligatoires d'un document et des étapes bloquées s'ils manquent.", moduleId: "m7" },
    { term: "ATP (Available-to-Promise)", definition: "Quantité disponible à promettre : stock plus entrées prévues moins sorties prévues.", moduleId: "m7" },
    { term: "Flux de documents", definition: "Affichage de la chaîne des documents liés (offre, commande, livraison, facture) et de leurs statuts.", moduleId: "m7" },
    { term: "Info client-article", definition: "Donnée de base qui associe la référence du client à notre article.", moduleId: "m7" },
  ],
  faq: [
    { q: "Quelle différence entre OR et TA ?", a: "Aucune : TA est le code allemand d'origine, OR sa traduction dans les écrans en anglais et en français. La table contient TA.", moduleId: "m7" },
    { q: "Pourquoi ma commande ne propose-t-elle aucun prix ?", a: "Soit la fiche de condition n'existe pas ou n'est pas valide à la date de prix, soit aucun schéma de calcul n'est déterminé pour le domaine commercial, le schéma de document et le schéma client. L'analyse des conditions, dans l'onglet Conditions, le dit précisément.", moduleId: "m7" },
    { q: "Peut-on supprimer un poste de commande déjà livré ?", a: "Non. On peut seulement poser un motif de rejet sur la quantité restante. Un document qui a des documents de suite ne peut plus être supprimé.", moduleId: "m7" },
  ],
};
