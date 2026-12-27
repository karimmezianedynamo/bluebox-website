import type { ModuleContent } from "../types";
import { day } from "./h";

export const m8: ModuleContent = {
  moduleId: "m8",
  activities: [
    // ───────────── Semaine 6 · Jour 1 ─────────────
    ...day("m8", 6, 1)
      .lesson({
        title: "La technique des conditions",
        level: "intermediaire",
        min: 35,
        objective: "Expliquer comment SAP trouve un prix : table de conditions, séquence d'accès, type de condition, schéma de calcul.",
        content: `## Pourquoi c'est la leçon la plus importante de SD

La **technique des conditions** (Condition Technique) est le mécanisme par lequel SAP **cherche automatiquement une valeur** selon des critères. Elle sert à la **tarification**, mais aussi à la détermination des **sorties** (impressions), des **comptes de produits**, des **textes**, des articles de substitution. Qui la comprend une fois comprend la moitié du paramétrage SD, et une bonne partie de MM (prix d'achat, messages).

## Les cinq briques

| Brique | Question à laquelle elle répond | T-code |
|---|---|---|
| Catalogue de zones | Quels champs puis-je utiliser comme critères ? | V/03 (bouton zones) |
| **Table de conditions** | Pour quelle combinaison de champs le prix est-il défini ? | V/03, V/04, V/05 |
| **Séquence d'accès** | Dans quel ordre chercher, du plus précis au plus général ? | V/07 |
| **Type de condition** | De quel élément de prix s'agit-il : prix, remise, fret, taxe ? | V/06 |
| **Schéma de calcul** | Quels éléments, dans quel ordre, avec quels calculs ? | V/08 |

Et la donnée de base : la **fiche de condition** (Condition Record), créée par les utilisateurs dans **VK11**. Table d'en-tête KONH, table de valeur KONP ; les valeurs d'un document sont dans PRCD_ELEMENTS (S/4HANA).

## Un exemple complet

Besoin : « Le prix dépend d'abord du couple client et article ; à défaut, de la liste de prix du client ; à défaut, de l'article seul. »

**Tables de conditions**

| Table | Clé |
|---|---|
| 305 | Organisation commerciale, canal, client, article |
| 306 | Organisation commerciale, canal, type de liste de prix, devise, article |
| 304 | Organisation commerciale, canal, article |

**Séquence d'accès PR02**

| Étape | Table | Exclusif |
|---|---|---|
| 10 | 305 | X |
| 20 | 306 | X |
| 30 | 304 | X |

**Exclusif** : dès qu'une fiche est trouvée, la recherche s'arrête. Sans cette case, SAP continuerait et pourrait trouver plusieurs fiches.

**Type de condition PR00** (ou PPR0 dans les systèmes S/4HANA récents) : classe **B** (prix), type de calcul **C** (quantité), séquence d'accès **PR02**.

**Fiches de condition (VK11, PR00)**

| Niveau | Valeur |
|---|---|
| Client Bati Sud, article Disjoncteur 16A | 66 MAD |
| Liste de prix Grossistes, article Disjoncteur 16A | 68 MAD |
| Article Disjoncteur 16A | 70 MAD |

Résultat : Bati Sud paie 66. Un autre grossiste paie 68. Un client sans liste de prix paie 70.

## Les réglages d'un type de condition (V/06)

| Réglage | Valeurs courantes |
|---|---|
| Classe de condition | A remise ou majoration, B prix, D taxe |
| Type de calcul | A pourcentage, B montant fixe, C par quantité, D par poids brut |
| Signe | Positif (majoration), négatif (remise) |
| Séquence d'accès | Vide pour une condition purement manuelle |
| Condition d'en-tête, de poste | Saisissable au niveau en-tête, poste, ou les deux |
| Modifications manuelles | Qui a priorité : manuel ou automatique ; peut-on modifier le montant, supprimer |
| Barème | Base du barème : quantité, valeur, poids |
| Condition de groupe | Cumuler les quantités de plusieurs postes pour le barème |
| Limites supérieure et inférieure | Fourchette autorisée |

## Types de condition standard à connaître

| Type | Rôle |
|---|---|
| PR00 / PPR0 | Prix de base |
| K004 / DMA1 | Remise par article |
| K005 | Remise client et article |
| K007 / DCU1 | Remise par client |
| RA00, RB00 | Remise en pourcentage, en montant (manuelles) |
| KF00 | Fret |
| HM00 | Valeur de commande saisie à la main (en-tête) |
| MWST / TTX1 | TVA collectée |
| SKTO | Escompte (statistique) |
| VPRS | Coût interne (statistique) |
| R100 | Remise de 100 % pour postes gratuits |

Les noms diffèrent selon les versions : les systèmes S/4HANA récents livrent le schéma **Y17J01** avec PPR0, DMA1, TTX1 à la place de **RVAA01** avec PR00, K004, MWST. La logique est identique.

## L'analyse des conditions

Dans un poste de commande, onglet **Conditions**, bouton **Analyse** : SAP affiche, pour chaque type de condition, chaque accès tenté et son résultat : « fiche de condition trouvée », « fiche manquante », « accès non exécuté (condition préalable non remplie) ». C'est l'outil de diagnostic indispensable.`,
        keyPoints: [
          "La technique des conditions sert aux prix, aux sorties, aux comptes de produits, aux textes.",
          "Chaîne : table de conditions, séquence d'accès, type de condition, schéma de calcul, fiche de condition.",
          "La séquence d'accès cherche du plus précis au plus général ; Exclusif arrête à la première fiche trouvée.",
          "Type de condition : classe (prix, remise, taxe) et type de calcul (pourcentage, montant, quantité).",
          "L'analyse des conditions, dans l'onglet Conditions, explique chaque accès.",
        ],
      })
      .exercise({
        title: "Prévoir le prix trouvé par une séquence d'accès",
        level: "intermediaire",
        min: 35,
        objective: "Dérouler à la main la recherche de prix et de remises pour quatre commandes.",
        context: `## Paramétrage

Séquence d'accès du prix **PR00** : 1) client et article, exclusif ; 2) liste de prix et article, exclusif ; 3) article, exclusif.

Séquence d'accès de la remise **K007** : 1) client.
Séquence d'accès de la remise **K004** : 1) article.

## Fiches de condition (article : Disjoncteur 16A)

| Type | Clé | Valeur |
|---|---|---|
| PR00 | Client Bati Sud, article | 66 MAD |
| PR00 | Liste de prix 02 Grossistes, article | 68 MAD |
| PR00 | Article | 70 MAD ; barème : à partir de 500 pièces, 65 MAD |
| K007 | Client Bati Sud | −2 % |
| K007 | Client Élec Nord | −5 % |
| K004 | Article | −1 MAD par pièce, valide jusqu'au 30 du mois dernier |

Clients : **Bati Sud** (liste de prix 02), **Élec Nord** (liste de prix 02), **Mairie de Safi** (pas de liste de prix).`,
        steps: [
          "Commande 1 : Bati Sud, 100 pièces. Donnez le prix unitaire trouvé, l'accès utilisé et la valeur nette.",
          "Commande 2 : Élec Nord, 100 pièces. Même question.",
          "Commande 3 : Mairie de Safi, 600 pièces. Même question.",
          "Commande 4 : Bati Sud, 600 pièces. Le barème à 65 MAD s'applique-t-il ? Pourquoi ?",
          "Expliquez pourquoi la remise K004 ne s'applique à aucune commande.",
          "Dites ce que l'analyse des conditions afficherait pour K004.",
        ],
        deliverable: "Un tableau : commande, accès du prix, prix unitaire, remise, valeur nette.",
        solution: `## Corrigé

| Commande | Accès du prix | Prix | Remise K007 | Valeur nette |
|---|---|---|---|---|
| 1. Bati Sud, 100 | Étape 1 : client et article | 66 | −2 % | 100 × 66 = 6 600 ; −132 ; **6 468** |
| 2. Élec Nord, 100 | Étape 2 : liste de prix 02 | 68 | −5 % | 6 800 ; −340 ; **6 460** |
| 3. Mairie de Safi, 600 | Étape 3 : article, barème 500 | 65 | Aucune | 600 × 65 = **39 000** |
| 4. Bati Sud, 600 | Étape 1 : client et article | 66 | −2 % | 39 600 ; −792 ; **38 808** |

## Commande 4 : le piège

Le barème à 65 MAD est porté par la fiche de niveau **article**. Bati Sud a une fiche plus précise au niveau **client et article**, et l'accès est **exclusif** : la recherche s'arrête à 66 MAD. Le barème n'est jamais lu. Résultat paradoxal : avant remise, le client « privilégié » paie plus cher que la mairie pour 600 pièces.

Correction métier : ajouter un barème dans la fiche client et article de Bati Sud. C'est un cas réel très fréquent, et une bonne illustration à donner en entretien.

## La remise K004

Sa fiche a une **date de fin de validité dépassée**. SAP cherche les fiches valides à la **date de prix** de la commande : il n'en trouve pas.

L'analyse des conditions afficherait pour K004 : accès 10, « Fiche de condition manquante », avec les valeurs de clé utilisées (organisation commerciale, canal, article).

> La date de prix est par défaut la date de création de la commande. Une commande saisie aujourd'hui pour une livraison dans deux mois prend le prix d'aujourd'hui, sauf réglage contraire.`,
        tips: ["Devant tout problème de prix, ouvrez d'abord l'analyse des conditions. Elle donne la réponse neuf fois sur dix."],
      })
      .quiz({
        title: "Quiz : technique des conditions",
        level: "intermediaire",
        min: 10,
        objective: "Valider les briques de la technique des conditions.",
        questions: [
          {
            question: "Quel est le rôle de la séquence d'accès ?",
            options: ["Définir l'ordre de calcul du prix net", "Définir l'ordre de recherche des fiches de condition, du plus précis au plus général", "Définir les comptes de produits", "Définir les champs obligatoires de la commande"],
            answer: 1,
            explanation: "La séquence d'accès liste les tables de conditions à consulter, dans l'ordre. L'ordre de calcul du prix relève du schéma de calcul, les comptes de la détermination des comptes, les champs obligatoires de l'incomplétude.",
            concept: "Séquence d'accès",
          },
          {
            question: "Que signifie la case Exclusif dans une étape de séquence d'accès ?",
            options: ["La condition ne peut pas être modifiée à la main", "La recherche s'arrête dès qu'une fiche valide est trouvée", "La condition est réservée à un client", "La condition est statistique"],
            answer: 1,
            explanation: "Avec Exclusif, SAP ne consulte pas les étapes suivantes une fois une fiche trouvée. La modification manuelle se règle dans le type de condition, le caractère statistique dans le schéma de calcul.",
            concept: "Séquence d'accès",
          },
          {
            question: "Avec quelle transaction un utilisateur crée-t-il une fiche de condition de prix ?",
            options: ["V/06", "V/08", "VK11", "VOV8"],
            answer: 2,
            explanation: "VK11 crée les fiches de condition (donnée de base). V/06 paramètre les types de condition, V/08 les schémas de calcul, VOV8 les types de documents de vente.",
            concept: "Conditions de prix (VK11)",
          },
          {
            question: "Où définit-on qu'une condition est une remise en pourcentage ?",
            options: ["Dans la table de conditions", "Dans le type de condition (classe et type de calcul)", "Dans la séquence d'accès", "Dans la fiche client"],
            answer: 1,
            explanation: "Le type de condition porte la classe (remise ou majoration) et le type de calcul (pourcentage). La table de conditions ne définit que les champs clés, la séquence d'accès l'ordre de recherche.",
            concept: "Type de condition",
          },
        ],
      })
      .done(),

    // ───────────── Semaine 6 · Jour 2 ─────────────
    ...day("m8", 6, 2)
      .lesson({
        title: "Le schéma de calcul et sa détermination",
        level: "avance",
        min: 35,
        objective: "Lire les colonnes d'un schéma de calcul et expliquer comment SAP choisit le schéma d'une commande.",
        content: `## Le schéma de calcul

Le **schéma de calcul** (Pricing Procedure, **V/08**) est la liste ordonnée des types de condition, avec les règles de calcul. C'est la « feuille de calcul » du prix.

## Les 16 colonnes

| Colonne | Rôle |
|---|---|
| **Niveau** (Step) | Numéro de ligne : 10, 20, 30 |
| **Compteur** | Sous-numéro quand plusieurs conditions partagent un niveau |
| **Type de condition** | PR00, K007... Vide pour une ligne de sous-total |
| **Désignation** | Texte, repris du type de condition ou saisi pour un sous-total |
| **De, À** (From, To) | Lignes servant de **base de calcul** : une remise en % de la ligne 100, ou la somme des lignes 100 à 299 |
| **Manuel** | La condition n'est jamais proposée ; elle n'apparaît que si on la saisit |
| **Obligatoire** | Sans cette condition, le document est incomplet (prix, TVA) |
| **Statistique** | La valeur est calculée et affichée, mais **n'entre pas** dans le montant net (VPRS, SKTO) |
| **Impression** | La ligne apparaît-elle sur les documents imprimés ? |
| **Sous-total** | Stocke la valeur dans une zone du poste (KZWI1 à 6, base de remise, valeur de crédit...) pour un usage ultérieur |
| **Condition préalable** (Requirement) | Routine : la condition n'est lue que si elle est remplie. Ex. 2 : poste pertinent pour la tarification |
| **Formule de calcul alternative** (CalType) | Routine qui remplace le calcul standard du montant |
| **Formule de base alternative** (BasType) | Routine qui remplace la base de calcul |
| **Clé de compte** (AcyKy) | Lien vers le compte de produits : ERL produits, ERS réductions, ERF fret, MWS taxe |
| **Clé de provision** (Accruals) | Clé pour les provisions (ristournes) |

## Un schéma simplifié

| Niv. | Type | Désignation | De | Man. | Oblig. | Stat. | Sous-total | Cond. préal. | Clé compte |
|---|---|---|---|---|---|---|---|---|---|
| 10 | PR00 | Prix | | | X | | | 2 | ERL |
| 100 | | Montant brut | | | | | 1 | | |
| 110 | K007 | Remise client | 100 | | | | | 2 | ERS |
| 120 | K004 | Remise article | 100 | | | | | 2 | ERS |
| 130 | RA00 | Remise manuelle % | 100 | X | | | | 2 | ERS |
| 300 | | Montant net | | | | | 2 | | |
| 400 | KF00 | Fret | | | | | | 2 | ERF |
| 500 | | Valeur nette avec fret | | | | | | | |
| 600 | MWST | TVA collectée | 500 | | X | | | 10 | MWS |
| 700 | | Total TTC | | | | | A | | |
| 800 | SKTO | Escompte | | | | X | | 9 | |
| 900 | VPRS | Coût interne | | | | X | B | 4 | |
| 950 | | Marge | | | | | | | |

Lecture : les remises 110 à 130 se calculent toutes sur la ligne 100 (colonne De). La TVA se calcule sur la ligne 500. VPRS est statistique et stockée en sous-total B (coût) : la ligne Marge en déduit le bénéfice.

## Comment SAP choisit le schéma

La **détermination du schéma de calcul** (**OVKK**) combine :

| Critère | D'où vient-il ? | Défini dans |
|---|---|---|
| **Domaine commercial** | De la commande | |
| **Schéma de document** | Du **type de document de vente** (VOV8) | OVKI, affectation OVKJ |
| **Schéma client** | De la **fiche client**, onglet Commandes | OVKP |

Domaine commercial + schéma de document + schéma client = **schéma de calcul**.

OVKK indique aussi le **type de condition proposé à la saisie** : celui de la colonne Prix dans la synthèse de la commande.

Exemple : 1710/10/00 + schéma de document A + schéma client 1 donne RVAA01. On peut ainsi avoir un schéma pour les clients nationaux et un autre pour l'export, simplement en changeant le schéma client.

## Le chemin SPRO

**Administration des ventes, Fonctions de base, Tarification, Pilotage de la tarification** : tables de conditions, séquences d'accès, types de condition, schémas de calcul et leur détermination.

## Redéterminer les prix

Dans une commande, bouton **Mise à jour** de l'onglet Conditions : choix du type de redétermination (B : recalcul complet ; C : conserver les conditions manuelles ; G : seulement les taxes). Le contrôle de copie vers la facture utilise le même réglage.

## Créer son schéma

On ne modifie pas RVAA01 : on le copie en **ZVAA01**, on ajoute ses types de condition Z, on l'affecte dans OVKK.`,
        keyPoints: [
          "Le schéma de calcul liste les types de condition avec 16 colonnes de règles.",
          "De et À donnent la base de calcul ; Statistique exclut la ligne du net ; Obligatoire rend le document incomplet si elle manque.",
          "La clé de compte (ERL, ERS, ERF, MWS) relie chaque ligne au compte de produits.",
          "Détermination : domaine commercial + schéma de document (type de commande) + schéma client (fiche client), dans OVKK.",
          "On copie RVAA01 en ZVAA01 avant toute modification.",
        ],
      })
      .exercise({
        title: "Calculer une facture ligne à ligne et diagnostiquer un schéma",
        level: "avance",
        min: 40,
        objective: "Appliquer un schéma de calcul à la main et trouver la cause de deux anomalies.",
        context: `## Schéma (celui de la leçon) et données

Commande de Bati Sud : **200 pièces** du Disjoncteur 16A.

- PR00 : 66 MAD par pièce.
- K007 : −2 %.
- RA00 : le vendeur saisit −3 % à la main.
- KF00 : fret de 250 MAD, montant fixe.
- MWST : 20 %.
- SKTO : 1 % (conditions de paiement du client).
- VPRS : 45 MAD par pièce.

## Deux anomalies signalées

**A.** « Pour le client export Sahel Trading, la commande n'a aucun prix et le message dit : le schéma de calcul n'a pas pu être déterminé. »
**B.** « Sur une commande, la remise manuelle de 3 % a été calculée sur le montant déjà remisé, pas sur le brut. Le client conteste. »`,
        steps: [
          "Calculez le montant brut (ligne 100).",
          "Calculez les remises 110 et 130, toutes deux sur la ligne 100.",
          "Calculez le montant net (300), la valeur avec fret (500), la TVA (600) et le total TTC (700).",
          "Calculez l'escompte et la marge. Entrent-ils dans le total facturé ?",
          "Anomalie A : hypothèse, vérification, correction.",
          "Anomalie B : quelle colonne du schéma est en cause ? Quelle valeur faudrait-il ?",
        ],
        deliverable: "Le tableau de calcul complet et deux fiches de diagnostic.",
        solution: `## Calcul

| Niv. | Ligne | Calcul | Valeur |
|---|---|---|---|
| 10 | PR00 | 200 × 66 | 13 200,00 |
| 100 | Montant brut | | **13 200,00** |
| 110 | K007 −2 % | 13 200 × 2 % | −264,00 |
| 130 | RA00 −3 % | 13 200 × 3 % | −396,00 |
| 300 | Montant net | 13 200 − 264 − 396 | **12 540,00** |
| 400 | KF00 | Montant fixe | 250,00 |
| 500 | Valeur nette avec fret | | **12 790,00** |
| 600 | MWST 20 % | 12 790 × 20 % | 2 558,00 |
| 700 | Total TTC | | **15 348,00** |
| 800 | SKTO 1 % (statistique) | sur la base de l'escompte | environ 153 |
| 900 | VPRS (statistique) | 200 × 45 | 9 000,00 |
| 950 | Marge | 12 540 − 9 000 | 3 540,00 |

L'escompte et le coût sont **statistiques** : ils n'entrent pas dans le total facturé de 15 348 MAD. L'escompte ne sera déduit qu'au paiement, si le client paie dans le délai.

## Anomalie A : schéma non déterminé

- **Hypothèse** : le client export a un **schéma client** différent (par exemple 2), et aucune ligne OVKK n'existe pour domaine commercial + schéma de document + schéma client 2. Ou bien le champ schéma client est vide dans sa fiche.
- **Vérification** : BP, rôle FLCU01, onglet Commandes, champ Schéma client ; VOV8 pour le schéma de document du type de commande ; puis OVKK.
- **Correction** : renseigner le schéma client dans la fiche (donnée de base), ou ajouter la ligne manquante dans OVKK (paramétrage).

## Anomalie B : base de calcul de la remise

La colonne **De** de la ligne RA00 est en cause. Si elle est vide, la remise en pourcentage se calcule sur le **sous-total courant** (la valeur cumulée juste au-dessus, donc après K007). Pour un calcul sur le brut, il faut **De = 100**.

Écart sur notre exemple : 3 % de 12 936 = 388,08 au lieu de 396. Faible ici, mais contractuellement important.

> Deux remises « en cascade » ou « sur le brut » ne donnent pas le même prix. C'est une question à poser explicitement au client en atelier tarification.`,
      })
      .quiz({
        title: "Quiz : schéma de calcul",
        level: "avance",
        min: 10,
        objective: "Valider les colonnes du schéma de calcul et sa détermination.",
        questions: [
          {
            question: "Quels critères déterminent le schéma de calcul d'une commande ?",
            options: ["Domaine commercial, schéma de document, schéma client", "Type de poste, type de MRP", "Client, article, division", "Type de facture, groupe d'imputation"],
            answer: 0,
            explanation: "OVKK combine le domaine commercial, le schéma de document (issu du type de commande) et le schéma client (issu de la fiche client). Les autres combinaisons servent à d'autres déterminations.",
            concept: "Détermination du schéma de calcul",
          },
          {
            question: "Que signifie la case Statistique sur une ligne du schéma de calcul ?",
            options: ["La condition est obligatoire", "La valeur est calculée mais n'entre pas dans le montant net", "La condition ne peut être saisie qu'à la main", "La condition est imprimée"],
            answer: 1,
            explanation: "Une condition statistique est affichée à titre d'information (coût, escompte) sans modifier la valeur du document. Obligatoire, Manuel et Impression sont d'autres colonnes.",
            concept: "Colonnes du schéma de calcul",
          },
          {
            question: "À quoi sert la clé de compte (ERL, ERS) dans le schéma de calcul ?",
            options: ["À déterminer le poste d'expédition", "À relier la ligne de prix au compte de produits en comptabilité", "À choisir la séquence d'accès", "À définir la devise"],
            answer: 1,
            explanation: "La clé de compte est un des critères de la détermination des comptes de produits (VKOA). Elle n'a aucun rôle dans l'expédition, la recherche de fiches ou la devise.",
            concept: "Clé de compte",
          },
          {
            question: "Une remise en pourcentage doit se calculer sur le montant brut de la ligne 100. Quelle colonne faut-il renseigner ?",
            options: ["Sous-total", "De (From) avec 100", "Condition préalable", "Clé de provision"],
            answer: 1,
            explanation: "La colonne De indique la ligne servant de base de calcul. Sous-total stocke une valeur, Condition préalable conditionne la lecture, la clé de provision sert aux ristournes.",
            concept: "Colonnes du schéma de calcul",
          },
        ],
      })
      .done(),

    // ───────────── Semaine 6 · Jour 3 ─────────────
    ...day("m8", 6, 3)
      .lesson({
        title: "Atelier tarification : créer une remise, taxes et cas particuliers",
        level: "avance",
        min: 30,
        objective: "Dérouler la création complète d'un type de condition et connaître la détermination de la TVA et les fonctions spéciales.",
        content: `## Créer une nouvelle remise en six étapes

Besoin : « une remise par **groupe de clients** et **groupe d'articles** ».

1. **Catalogue de zones** : vérifier que les champs KDGRP (groupe de clients) et MATKL (groupe de marchandises) y sont. Sinon, les ajouter.
2. **Table de conditions** (**V/03**) : créer la table **9xx** (les numéros au-delà de 500 sont réservés au client) avec organisation commerciale, canal, groupe de clients, groupe de marchandises. Générer.
3. **Séquence d'accès** (**V/07**) : créer **ZGRP**, étape 10, table 9xx. Vérifier les zones de l'accès.
4. **Type de condition** (**V/06**) : copier K007 en **ZGRP**. Classe A, type de calcul A (pourcentage), signe négatif, séquence d'accès ZGRP.
5. **Schéma de calcul** (**V/08**) : dans ZVAA01, insérer ZGRP après les autres remises, De = 100, condition préalable 2, clé de compte ERS.
6. **Fiche de condition** (**VK11**) : groupe de clients 02, groupe de marchandises Appareillage, −4 %.

Puis tester dans VA01 et lire l'**analyse**.

## La détermination de la TVA

La taxe (MWST ou TTX1) dépend de trois éléments :

| Élément | Source |
|---|---|
| **Pays de départ** | La division de livraison |
| **Pays de destination** | Le réceptionnaire |
| **Classification fiscale client** | Fiche client, onglet Facturation (0 exonéré, 1 assujetti) |
| **Classification fiscale article** | Fiche article, vue Ventes 1 (0 exonéré, 1 taux normal, 2 taux réduit) |

La fiche de condition MWST (VK11) associe ces critères à un **code TVA**, qui porte le taux et le compte (paramétrage FI, FTXP).

Paramétrage SD : **OVK1** (catégories de taxe par pays), **OVK3** et **OVK4** (classifications client et article), **OVK6** (affectation des divisions pour la taxe).

## Fonctions spéciales

| Fonction | Principe | Exemple |
|---|---|---|
| **Barème** | Le prix ou la remise varie par tranche de quantité, valeur ou poids | −2 % à partir de 100, −5 % à partir de 500 |
| **Condition de groupe** | Le barème s'apprécie sur le cumul de plusieurs postes | Remise sur le total des articles d'une même gamme |
| **Exclusion de conditions** | Entre plusieurs remises, garder la meilleure pour le client | Meilleure de la remise client ou de la promotion |
| **Condition supplémentaire** | Une remise attachée à un prix, toujours appliquée avec lui | |
| **Limites** | Refuser un prix manuel hors fourchette | Remise manuelle maximale 10 % |
| **Remise en nature** (free goods) | Quantité offerte | 10 achetés, 1 offert (VBN1) |
| **Hiérarchie de clients** | Une condition définie pour une centrale d'achat vaut pour ses magasins | |
| **Prix minimal** (PMIN) | Si le net tombe sous un plancher, SAP ajoute la différence | |
| **Arrondi** | Règle d'arrondi par condition ou finale | |

## Ristournes et S/4HANA

Les remises de fin de période (ristournes) ne passent plus par l'ancien module de bonification SD : S/4HANA utilise la **gestion des contrats de règlement** (Condition Contract Management, WCOCO). À citer, sans entrer dans le détail.

## Les trois questions d'un atelier tarification

1. **De quoi dépend chaque prix et chaque remise ?** (client, article, quantité, canal, période)
2. **Dans quel ordre et sur quelle base se calculent les remises ?** (sur le brut, en cascade)
3. **Qui a le droit de modifier quoi à la main, et dans quelles limites ?**

Chaque réponse se traduit directement : tables et séquences d'accès, colonnes du schéma, réglages du type de condition.`,
        keyPoints: [
          "Créer une remise : zones, table 9xx, séquence d'accès, type de condition, schéma, fiche de condition.",
          "TVA : pays de départ et de destination, classification fiscale du client et de l'article.",
          "Barème, condition de groupe, exclusion de conditions, limites, remise en nature.",
          "Ristournes dans S/4HANA : contrats de règlement.",
          "Atelier : de quoi dépend le prix, sur quelle base, qui peut le modifier.",
        ],
      })
      .exercise({
        kind: "simulation",
        title: "Atelier tarification chez un distributeur",
        level: "avance",
        min: 45,
        objective: "Transformer la politique tarifaire d'un client en conception de conditions.",
        context: `## Compte rendu d'atelier, Atlas Distribution

Le directeur commercial décrit sa politique :

1. « Chaque article a un **prix catalogue**. Les grossistes et les installateurs ont chacun leur **tarif**. Quelques grands comptes ont des **prix négociés** par article. »
2. « Chaque client a une **remise de fidélité**, entre 0 et 5 %. »
3. « On fait des **promotions** par gamme, pendant un mois, en pourcentage. Promotion et fidélité **ne se cumulent pas** : on applique la plus favorable au client. »
4. « Les vendeurs peuvent ajouter un **geste commercial**, mais **pas plus de 5 %**. »
5. « Au-dessous de **2 000 MAD** de commande, on facture **150 MAD de port**. »
6. « Les ventes aux administrations exonérées se font **sans TVA**. »`,
        steps: [
          "Pour chaque règle, proposez le type de condition (standard ou Z) et sa séquence d'accès.",
          "Indiquez la fonction spéciale utilisée, s'il y en a une.",
          "Ordonnez les lignes dans un schéma de calcul, avec la colonne De des remises.",
          "Indiquez pour chaque condition qui maintient la fiche et où.",
          "Listez trois questions complémentaires à poser au client.",
          "Proposez cinq cas de test.",
        ],
        deliverable: "Un tableau de conception (règle, type de condition, accès, fonction spéciale) et une liste de cas de test.",
        solution: `## Conception

| Règle | Type de condition | Séquence d'accès | Fonction spéciale |
|---|---|---|---|
| 1. Prix | PR00 | 1) client et article ; 2) liste de prix et article ; 3) article, toutes exclusives | Liste de prix dans la fiche client : 01 Installateurs, 02 Grossistes |
| 2. Fidélité | K007 | Client | |
| 3. Promotion | ZPRO, copie de K004, en % | Groupe de prix article (gamme) | Dates de validité d'un mois ; **exclusion de conditions** entre K007 et ZPRO : la plus favorable |
| 4. Geste commercial | RA00, manuelle | Aucune | **Limite** inférieure de −5 % dans la fiche ou le type de condition |
| 5. Port | ZPOR, condition d'en-tête ou de groupe, montant fixe | Organisation commerciale | **Barème sur la valeur** : de 0 à 1 999,99 : 150 ; à partir de 2 000 : 0 ; condition de groupe pour apprécier le total |
| 6. TVA | MWST | Pays et classifications fiscales | Classification fiscale client 0 pour les administrations exonérées |

## Schéma (extrait)

| Niv. | Type | De | Remarque |
|---|---|---|---|
| 10 | PR00 | | Obligatoire, clé ERL |
| 100 | Brut | | |
| 110 | K007 | 100 | Groupe d'exclusion A |
| 120 | ZPRO | 100 | Groupe d'exclusion A |
| 130 | RA00 | 100 | Manuelle |
| 300 | Net | | |
| 400 | ZPOR | | Clé ERF |
| 600 | MWST | 300 à 400 | Obligatoire, clé MWS |

## Qui maintient quoi

Le service **tarification** maintient PR00, ZPRO et ZPOR dans VK11. Le **responsable commercial** maintient K007. Le **vendeur** saisit RA00 dans la commande. La **comptabilité clients** valide la classification fiscale à la création du client.

## Questions complémentaires

- Les remises se calculent-elles sur le brut ou en cascade ?
- Le port s'apprécie-t-il sur le montant avant ou après remises ? Par commande ou par livraison ?
- Quelle date fait foi pour le prix : commande, livraison ou facture ?

## Cas de test

| Cas | Attendu |
|---|---|
| Grossiste sans prix négocié | Prix de la liste 02 |
| Grand compte avec prix négocié | Prix client et article |
| Client fidélité 3 %, promotion 5 % sur la gamme | Seule la promotion s'applique |
| Vendeur saisit −8 % | Refus : limite dépassée |
| Commande de 1 500 MAD, puis de 2 500 MAD | Port de 150, puis 0 |

> Un atelier tarification bien mené produit ce tableau. C'est lui que vous paramétrez ensuite, ligne par ligne.`,
        tips: ["Faites toujours valider la conception par des exemples chiffrés fournis par le client : de vraies factures recalculées."],
      })
      .quiz({
        title: "Quiz : tarification avancée",
        level: "avance",
        min: 10,
        objective: "Valider la création d'une condition, la TVA et les fonctions spéciales.",
        questions: [
          {
            question: "Dans quel ordre crée-t-on les objets d'une nouvelle condition ?",
            options: ["Schéma, type de condition, table, séquence d'accès", "Table de conditions, séquence d'accès, type de condition, schéma de calcul", "Fiche de condition, schéma, table", "Type de condition, table, fiche, séquence"],
            answer: 1,
            explanation: "Chaque objet s'appuie sur le précédent : la séquence d'accès utilise la table, le type de condition utilise la séquence, le schéma utilise le type de condition. La fiche de condition vient en dernier.",
            concept: "Création d'un type de condition",
          },
          {
            question: "Quels éléments déterminent la TVA dans une vente ?",
            options: ["Le type de commande et le poste d'expédition", "Les pays de départ et de destination, et les classifications fiscales du client et de l'article", "Le groupe d'acheteurs et la division", "Le payeur et ses conditions de paiement"],
            answer: 1,
            explanation: "La condition de taxe est recherchée selon le pays de départ (division), le pays de destination (réceptionnaire) et les classifications fiscales. Les autres éléments n'interviennent pas.",
            concept: "Détermination de la TVA",
          },
          {
            question: "Quelle fonction garantit que seule la remise la plus favorable s'applique entre deux remises ?",
            options: ["Le barème", "L'exclusion de conditions", "La condition de groupe", "La condition supplémentaire"],
            answer: 1,
            explanation: "L'exclusion de conditions compare des conditions et retient la meilleure. Le barème fait varier une valeur par tranche, la condition de groupe cumule plusieurs postes, la condition supplémentaire lie une remise à un prix.",
            concept: "Fonctions spéciales de tarification",
          },
          {
            question: "Quels numéros de table de conditions sont réservés aux créations du client ?",
            options: ["De 001 à 500", "À partir de 501", "Uniquement 999", "Aucun, il faut une clé développeur"],
            answer: 1,
            explanation: "Les tables de 001 à 500 sont réservées à SAP ; le client crée les siennes à partir de 501. Aucune clé développeur n'est nécessaire : la table est générée par le paramétrage.",
            concept: "Table de conditions",
          },
        ],
      })
      .done(),
  ],
  useCases: [
    {
      id: "m8-uc1",
      moduleId: "m8",
      title: "200 000 fiches de prix à maintenir",
      client: "Grossiste alimentaire, 9 000 articles, 3 000 clients",
      situation: "Chaque commercial négociait des prix nets par client et par article. La mise à jour annuelle des tarifs prenait six semaines.",
      challenge: "Réduire le volume de fiches sans retirer aux commerciaux leur liberté de négociation.",
      approach: [
        "Analyser les prix : 80 % correspondaient en fait à un tarif catalogue moins une remise constante par client.",
        "Proposer un prix catalogue par article et une remise par client et par gamme.",
        "Conserver les prix nets pour les 5 % d'articles réellement négociés.",
        "Utiliser les modifications en masse des conditions (VK12 avec variation de prix, ou app Fiori de gestion des prix).",
      ],
      outcome: "De 200 000 à 25 000 fiches ; la hausse annuelle se fait en deux jours.",
      lesson: "Avant de paramétrer, cherchez la règle cachée derrière les prix. Une bonne structure de conditions réduit la maintenance pendant des années.",
    },
  ],
  glossary: [
    { term: "Technique des conditions", definition: "Mécanisme SAP de recherche automatique de valeurs (prix, sorties, comptes) à partir de tables, séquences d'accès et types de condition.", moduleId: "m8" },
    { term: "Table de conditions", definition: "Combinaison de champs clés pour laquelle on peut créer des fiches de condition.", moduleId: "m8" },
    { term: "Séquence d'accès", definition: "Ordre de consultation des tables de conditions, du plus spécifique au plus général.", moduleId: "m8" },
    { term: "Type de condition", definition: "Élément de prix (prix de base, remise, fret, taxe) avec ses règles de calcul.", moduleId: "m8" },
    { term: "Schéma de calcul (Pricing Procedure)", definition: "Liste ordonnée des types de condition et de leurs règles, qui produit le prix d'un document.", moduleId: "m8" },
    { term: "Fiche de condition", definition: "Donnée de base contenant une valeur de prix ou de remise pour une clé et une période (VK11).", moduleId: "m8" },
    { term: "Schéma client", definition: "Champ de la fiche client utilisé pour déterminer le schéma de calcul.", moduleId: "m8" },
    { term: "Schéma de document", definition: "Champ du type de document de vente utilisé pour déterminer le schéma de calcul.", moduleId: "m8" },
    { term: "Barème", definition: "Échelle de valeurs d'une condition selon la quantité, la valeur ou le poids.", moduleId: "m8" },
    { term: "Clé de compte", definition: "Clé du schéma de calcul (ERL, ERS, ERF, MWS) reliant une ligne de prix à un compte de produits.", moduleId: "m8" },
    { term: "Condition statistique", definition: "Condition calculée pour information, sans effet sur la valeur nette du document.", moduleId: "m8" },
    { term: "Exclusion de conditions", definition: "Fonction qui retient la condition la plus favorable parmi un groupe.", moduleId: "m8" },
  ],
  faq: [
    { q: "PR00 ou PPR0 : lequel utiliser ?", a: "Cela dépend du contenu livré dans votre système. Les systèmes issus d'ECC ou avec le schéma RVAA01 utilisent PR00. Les systèmes S/4HANA avec le contenu Best Practices utilisent PPR0 dans le schéma Y17J01. Le fonctionnement est le même.", moduleId: "m8" },
    { q: "Pourquoi ma fiche de condition n'est-elle pas trouvée ?", a: "Vérifiez dans l'analyse des conditions : dates de validité par rapport à la date de prix, valeurs de clé exactes (domaine commercial, unité, devise), condition préalable non remplie, ou accès précédent exclusif qui a déjà trouvé une fiche.", moduleId: "m8" },
    { q: "La technique des conditions existe-t-elle aussi en MM ?", a: "Oui. Les prix d'achat utilisent le même mécanisme, avec des schémas de calcul d'achat (M/08), des types de condition comme PB00 et des fiches gérées dans la fiche infos-achats ou MEK1.", moduleId: "m8" },
  ],
};
