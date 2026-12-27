import type { ModuleContent } from "../types";
import { day } from "./h";

export const m9: ModuleContent = {
  moduleId: "m9",
  activities: [
    // ───────────── Semaine 6 · Jour 4 ─────────────
    ...day("m9", 6, 4)
      .lesson({
        title: "Livraison, prélèvement et sortie de marchandises",
        level: "debutant",
        min: 30,
        objective: "Créer une livraison, la prélever et comptabiliser la sortie de marchandises.",
        content: `## La livraison sortante

La **livraison sortante** (Outbound Delivery) est le document qui pilote l'expédition : elle dit au magasin **quoi préparer, d'où, pour qui et pour quand**. Elle se crée à partir de la commande, quand la **date de mise à disposition** est atteinte.

| Niveau | Contenu | Table |
|---|---|---|
| En-tête | Réceptionnaire, **poste d'expédition**, itinéraire, dates, poids total | LIKP |
| Poste | Article, quantité à livrer, **quantité prélevée**, division, magasin, lot | LIPS |

Pas d'échéance dans une livraison : chaque échéance de commande devient un poste de livraison.

## Les étapes

| Étape | Transaction | Effet |
|---|---|---|
| 1. Créer la livraison | **VL01N** (une commande) ; **VL10A**, VL10C (liste des commandes à livrer, traitement collectif) | Le besoin de la commande devient un besoin de livraison |
| 2. Prélever (picking) | VL02N, onglet Prélèvement : saisir la **quantité prélevée** ; ou via un ordre de transfert de l'entrepôt | La marchandise est sortie des rayons |
| 3. Emballer (facultatif) | VL02N, bouton Emballer : unités de manutention | Colis et palettes |
| 4. Sortie de marchandises | VL02N, bouton **Comptabiliser la sortie de marchandises** (Post Goods Issue, PGI) | Stock et comptabilité mis à jour |

Liste de suivi : **VL06O** (moniteur des livraisons sortantes) : à prélever, à confirmer, pour sortie de marchandises. En Fiori : Créer des livraisons sortantes, Gérer les livraisons sortantes, Prélever les livraisons sortantes.

## Ce que fait la sortie de marchandises

1. Le **stock diminue** : document article, code mouvement **601**.
2. Une **pièce comptable** est créée : **coût des ventes** au débit (clé GBB, modificateur VAX), **stock** au crédit (BSX), valorisée au prix de la fiche article.
3. Le **besoin** de la livraison disparaît de MD04.
4. Le **statut** de la commande et de la livraison passe à « entièrement traité » pour l'expédition.
5. La livraison entre dans l'**échéancier de facturation**.

C'est le moment du **transfert de propriété** dans la plupart des cas. Remarquez : le coût des ventes est comptabilisé à la sortie de marchandises, le chiffre d'affaires à la facture.

## Conditions pour créer une livraison

- La commande est **complète** et **non bloquée** (livraison, crédit).
- Une **échéance confirmée** arrive à sa date de mise à disposition (dans la période de sélection).
- Le type d'échéance est **pertinent pour la livraison**.
- Le contrôle de copie commande vers livraison existe.

## Livraisons partielles et regroupement

- **Livraison partielle** : si le client l'accepte (fiche client, onglet Expédition : nombre de livraisons partielles autorisées), on livre ce qui est disponible, le reste plus tard.
- **Livraison complète** exigée : rien ne part tant que tout n'est pas disponible.
- **Regroupement de commandes** : plusieurs commandes dans une seule livraison, si le client l'autorise et si poste d'expédition, réceptionnaire, itinéraire et incoterms sont identiques.
- **Scission** : inversement, une commande se scinde en plusieurs livraisons si ces critères diffèrent.

## Annuler

- **VL09** : annuler la sortie de marchandises (code 602).
- Puis VL02N : remettre la quantité prélevée à zéro et supprimer la livraison.

On défait toujours dans l'ordre inverse : facture, sortie de marchandises, prélèvement, livraison.

## Le prélèvement et l'entrepôt

Sans gestion d'entrepôt, la quantité prélevée se saisit dans la livraison. Avec **EWM** ou la gestion d'emplacements, la livraison est transmise à l'entrepôt, qui crée des tâches de prélèvement et confirme en retour. Pour un consultant SD, l'important est le résultat : statut de prélèvement « entièrement prélevé » avant la sortie de marchandises.`,
        keyPoints: [
          "La livraison (LIKP, LIPS) pilote l'expédition ; elle se crée avec VL01N ou VL10A.",
          "Étapes : livraison, prélèvement, emballage facultatif, sortie de marchandises.",
          "Sortie de marchandises : code 601, coût des ventes au débit, stock au crédit.",
          "Livraison partielle, livraison complète et regroupement se règlent dans la fiche client.",
          "Annulation dans l'ordre inverse : VL09 annule la sortie de marchandises.",
        ],
      })
      .exercise({
        title: "Livrer la commande de Bati Sud",
        level: "debutant",
        min: 35,
        objective: "Créer la livraison, prélever, comptabiliser la sortie de marchandises et lire les effets.",
        context: `Reprenez la commande de **100 Disjoncteurs 16A** pour Bati Sud (semaine 5, jour 3). Elle doit partir aujourd'hui pour Tiznit.

Le magasin ne trouve que **80 pièces** en rayon ; les 20 autres sont introuvables pour l'instant.`,
        steps: [
          "Notez le stock (MMBE) et la situation dans MD04 avant de commencer.",
          "VL01N : poste d'expédition, date de sélection, numéro de commande. Vérifiez la quantité à livrer.",
          "Onglet Prélèvement : magasin, quantité prélevée 80. Ramenez aussi la quantité à livrer à 80. Enregistrez.",
          "VL02N : comptabilisez la sortie de marchandises.",
          "Affichez le flux de documents depuis la commande. Ouvrez le document article puis la pièce comptable.",
          "Vérifiez MMBE et MD04. Regardez le statut de la commande dans VA03 et l'onglet Échéances.",
          "Répondez : que deviennent les 20 pièces non livrées ? De quoi cela dépend-il ?",
        ],
        deliverable: "Le numéro de livraison, l'écriture de la sortie de marchandises et la réponse à la question.",
        solution: `## Écriture de la sortie de marchandises

80 pièces, valorisées au prix moyen de l'article (53 MAD dans notre fil rouge) = 4 240 MAD.

| Compte | Clé | Débit | Crédit |
|---|---|---|---|
| Coût des ventes | GBB, modificateur VAX | 4 240 | |
| Stock de marchandises | BSX | | 4 240 |

Le montant ne dépend **pas** du prix de vente : c'est le coût. Le chiffre d'affaires viendra avec la facture.

## Flux de documents

Offre, Commande (statut : en cours de traitement), Livraison (statut : entièrement traitée), Prélèvement, Sortie de marchandises (document article 601).

## Autres constats

- MMBE : stock diminué de 80.
- MD04 : le besoin de la commande est passé de 100 à **20**.
- Commande : statut de livraison **partiellement livré**.

## Les 20 pièces restantes

Elles restent **ouvertes dans la commande** et feront l'objet d'une seconde livraison quand le stock sera disponible, **si le client accepte les livraisons partielles**. Cela dépend de :

- la fiche client, onglet Expédition : **livraison complète exigée** ou nombre de **livraisons partielles** autorisées ;
- les **tolérances de sous-livraison** du poste : si 80 est dans la tolérance, le poste peut être considéré comme soldé.

Si le client ne veut pas du reliquat, on pose un **motif de rejet** sur la quantité restante dans VA02.

> Au magasin, les 20 pièces introuvables sont un écart de stock : elles appellent un comptage d'inventaire (MI01) de l'emplacement. Un consultant fait le lien entre l'incident d'expédition et l'inventaire.`,
      })
      .quiz({
        title: "Quiz : livraison et sortie de marchandises",
        level: "debutant",
        min: 10,
        objective: "Valider les étapes de l'expédition et leurs effets.",
        questions: [
          {
            question: "Quelle écriture comptable génère la sortie de marchandises d'une livraison client ?",
            options: ["Débit client, crédit chiffre d'affaires", "Débit coût des ventes, crédit stock", "Débit stock, crédit GR/IR", "Aucune écriture"],
            answer: 1,
            explanation: "La sortie de marchandises débite le coût des ventes et crédite le stock, au prix de valorisation. Le chiffre d'affaires est comptabilisé à la facture. Stock à GR/IR est l'écriture d'une réception d'achat.",
            concept: "Écritures de la sortie de marchandises",
          },
          {
            question: "Quel code mouvement est utilisé pour la sortie de marchandises d'une livraison standard ?",
            options: ["101", "261", "601", "641"],
            answer: 2,
            explanation: "601 est la sortie de marchandises pour livraison client. 101 est une entrée sur commande, 261 une sortie pour ordre de fabrication, 641 une sortie pour commande de transfert.",
            concept: "Codes mouvement",
          },
          {
            question: "Dans quelles tables trouve-t-on l'en-tête et les postes d'une livraison ?",
            options: ["VBAK et VBAP", "LIKP et LIPS", "VBRK et VBRP", "EKKO et EKPO"],
            answer: 1,
            explanation: "LIKP et LIPS sont les tables de la livraison. VBAK et VBAP concernent la commande client, VBRK et VBRP la facture, EKKO et EKPO la commande d'achat.",
            concept: "Tables des documents SD",
          },
          {
            question: "Quelle transaction annule une sortie de marchandises ?",
            options: ["VL02N", "VL09", "VF11", "VL06O"],
            answer: 1,
            explanation: "VL09 annule la sortie de marchandises. VL02N modifie la livraison, VF11 annule une facture, VL06O est le moniteur des livraisons.",
            concept: "Annulations dans le flux SD",
          },
        ],
      })
      .done(),

    // ───────────── Semaine 6 · Jour 5 ─────────────
    ...day("m9", 6, 5)
      .lesson({
        title: "Paramétrer l'expédition",
        level: "intermediaire",
        min: 30,
        objective: "Expliquer les déterminations du poste d'expédition, de l'itinéraire et du magasin de prélèvement, et les types de livraison.",
        content: `## Trois déterminations à connaître par cœur

### 1. Le poste d'expédition

**Condition d'expédition** + **groupe de chargement** + **division** = **poste d'expédition**

| Critère | Source |
|---|---|
| Condition d'expédition | Fiche du donneur d'ordre, onglet Expédition (ou forcée par le type de commande) |
| Groupe de chargement | Fiche article, vue Ventes générales |
| Division | Poste de la commande |

Paramétrage : SPRO, **Logistics Execution, Expédition, Fonctions de base, Détermination du poste d'expédition** (affectation **OVL2**).

### 2. L'itinéraire

**Zone de départ** + **condition d'expédition** + **groupe de transport** + **zone de transport du réceptionnaire** = **itinéraire**

| Critère | Source |
|---|---|
| Zone de départ | Poste d'expédition |
| Condition d'expédition | Client |
| Groupe de transport | Fiche article, vue Ventes générales |
| Zone de transport | Adresse du réceptionnaire |

Paramétrage : Fonctions de base, Itinéraires, Détermination de l'itinéraire (**0VRF**). L'itinéraire porte le **délai de transit**, utilisé par l'ordonnancement.

### 3. Le magasin de prélèvement

**Poste d'expédition** + **division** + **condition de stockage** (fiche article) = **magasin** (règle MALA, **OVL3**).

## L'ordonnancement des livraisons

À rebours depuis la date de livraison souhaitée :

| Délai | Défini dans |
|---|---|
| Délai de transit | Itinéraire |
| Délai de préparation du transport | Itinéraire |
| Délai de chargement | Poste d'expédition |
| Délai de prélèvement et d'emballage | Poste d'expédition |

On obtient : date de sortie de marchandises, date de chargement, date de préparation du transport, **date de mise à disposition de l'article**. Le calendrier d'usine du poste d'expédition s'applique.

## Type de livraison et type de poste de livraison

| Objet | T-code | Standard |
|---|---|---|
| Type de livraison | **0VLK** | LF livraison sortante, LR retour, NL transfert de stock, NLCC transfert inter-sociétés |
| Type de poste de livraison | **0VLP** | TAN, REN, NLN |
| Détermination du type de poste de livraison | **0184** | Reprise du type de poste de la commande, ou détermination propre pour les livraisons sans commande |

Le **type de livraison** contrôle : la tranche de numéros, l'exigence d'une commande de référence, les règles de scission, la détermination de l'itinéraire à nouveau, la détermination des sorties et des partenaires.

Le **type de poste de livraison** contrôle : la **pertinence pour le prélèvement**, la détermination du magasin obligatoire, le contrôle de la quantité zéro, le contrôle de **sur-livraison**, la pertinence pour l'emballage.

## Les autres réglages

| Besoin | Où |
|---|---|
| Copie commande vers livraison | VTLA |
| Motifs de blocage de livraison et types de livraison concernés | Expédition, Livraisons, Motifs de blocage (OVLS, OVLX) |
| Incomplétude de la livraison | Fonctions de base, Incomplétude |
| Impression du bon de livraison | Sorties (technique des conditions, V/71 et suivants, ou BRF+) |
| Emballage | Types d'emballage, articles d'emballage, unités de manutention |
| Confirmation de prélèvement obligatoire | Par poste d'expédition |

## Le transport

Au-delà de la livraison, l'organisation des camions relève de **SAP Transportation Management** (TM) dans S/4HANA ; l'ancien module LE-TRA (documents de transport VT01N) n'est plus la cible. Sachez le situer.

> Les trois formules de détermination sont des questions d'entretien standard. Récitez-les jusqu'à ce qu'elles soient automatiques.`,
        keyPoints: [
          "Poste d'expédition = condition d'expédition + groupe de chargement + division.",
          "Itinéraire = zone de départ + condition d'expédition + groupe de transport + zone du réceptionnaire.",
          "Magasin de prélèvement = poste d'expédition + division + condition de stockage.",
          "0VLK type de livraison, 0VLP type de poste de livraison.",
          "Les délais d'ordonnancement viennent de l'itinéraire et du poste d'expédition.",
        ],
      })
      .exercise({
        title: "Faire fonctionner un nouveau poste d'expédition",
        level: "intermediaire",
        min: 40,
        objective: "Paramétrer un poste d'expédition et ses déterminations, puis diagnostiquer un échec de détermination.",
        context: `Atlas Distribution ouvre un quai **Express** à Casablanca pour les commandes urgentes, livrées en 24 heures.

- Nouveau poste d'expédition **Z171** rattaché à la division 1710.
- Nouvelle condition d'expédition **Z1 Express**.
- Les commandes d'un client ayant la condition Z1 doivent partir de Z171.

Premier test : la commande d'un client Express affiche « Aucun poste d'expédition n'a pu être déterminé pour le poste ».`,
        steps: [
          "Structure de l'entreprise : copiez le poste d'expédition 1710 en Z171 et affectez-le à la division 1710.",
          "Logistics Execution, Expédition, Fonctions de base, Détermination du poste d'expédition : créez la condition d'expédition Z1.",
          "Affectez les postes d'expédition (OVL2) : Z1 + groupe de chargement 0001 + division 1710 = Z171.",
          "Dans le poste d'expédition Z171 : délai de chargement et de prélèvement à 0 jour, zone de départ.",
          "Détermination de l'itinéraire : ajoutez une ligne pour la condition Z1 avec un itinéraire à un jour de transit.",
          "Détermination du magasin de prélèvement : ajoutez Z171 + 1710 + condition de stockage.",
          "Modifiez le client test : condition d'expédition Z1. Créez une commande.",
          "Analysez le message d'erreur du premier test : listez les causes possibles dans l'ordre de vérification.",
        ],
        deliverable: "Le poste d'expédition et l'itinéraire obtenus dans la commande test, et la liste ordonnée des causes possibles de l'erreur.",
        solution: `## Résultat attendu

Dans la commande, onglet Expédition du poste : poste d'expédition **Z171**, itinéraire Express, et dans l'onglet Échéances une date de mise à disposition égale à la date de livraison moins un jour ouvré.

## Diagnostic de « Aucun poste d'expédition déterminé »

Reprenez la formule et vérifiez chaque critère :

| Ordre | Critère | Où vérifier | Cause typique |
|---|---|---|---|
| 1 | Condition d'expédition | Commande, en-tête, onglet Expédition ; fiche client | Vide dans la fiche client |
| 2 | Groupe de chargement | Fiche article, vue Ventes générales/division, pour la division du poste | Vue non créée pour cette division, ou champ vide |
| 3 | Division du poste | Poste de commande | Division absente ou inattendue |
| 4 | Ligne d'affectation | OVL2 | La combinaison exacte Z1 + 0001 + 1710 n'existe pas |
| 5 | Affectation à la division | Structure de l'entreprise | Poste d'expédition non affecté à la division |

Dans notre cas, le plus probable : l'article a un groupe de chargement **0002** (ou vide) alors que la ligne OVL2 n'existe que pour 0001. Il faut une ligne par groupe de chargement utilisé.

## À retenir

- Un message « X n'a pas pu être déterminé » se résout en récitant la formule de détermination et en vérifiant chaque terme.
- La combinaison doit exister **exactement** : il n'y a pas de valeur générique.
- Si le type de commande **force** une condition d'expédition (VOV8), elle remplace celle du client : cas des commandes urgentes.

> Alternative de conception : un type de commande urgente (copie de RO) avec la condition d'expédition Z1 forcée. L'utilisateur choisit le type de commande, pas la fiche client. Demandez au client si l'urgence est une propriété du client ou de la commande.`,
        tips: ["Écrivez les trois formules de détermination sur une fiche et gardez-la sous les yeux pendant tout le support SD."],
      })
      .quiz({
        title: "Quiz : paramétrage de l'expédition",
        level: "intermediaire",
        min: 10,
        objective: "Valider les déterminations de l'expédition.",
        questions: [
          {
            question: "Quels critères déterminent le poste d'expédition ?",
            options: ["Condition d'expédition, groupe de chargement, division", "Zone de transport, groupe de transport, itinéraire", "Type de commande, type de poste, client", "Organisation commerciale, canal, secteur d'activité"],
            answer: 0,
            explanation: "Le poste d'expédition vient de la condition d'expédition (client), du groupe de chargement (article) et de la division. La zone et le groupe de transport servent à l'itinéraire.",
            concept: "Détermination du poste d'expédition",
          },
          {
            question: "Quel champ de la fiche article intervient dans la détermination de l'itinéraire ?",
            options: ["Le groupe de chargement", "Le groupe de transport", "Le groupe de types de poste", "Le groupe de marchandises"],
            answer: 1,
            explanation: "Le groupe de transport sert à l'itinéraire. Le groupe de chargement sert au poste d'expédition, le groupe de types de poste au type de poste, le groupe de marchandises aux achats.",
            concept: "Détermination de l'itinéraire",
          },
          {
            question: "Où est défini le délai de transit utilisé par l'ordonnancement ?",
            options: ["Dans le poste d'expédition", "Dans l'itinéraire", "Dans la fiche client", "Dans le type de livraison"],
            answer: 1,
            explanation: "Le délai de transit et le délai de préparation du transport sont dans l'itinéraire. Le poste d'expédition porte les délais de chargement et de prélèvement.",
            concept: "Ordonnancement des livraisons",
          },
          {
            question: "Quel objet contrôle si un poste de livraison doit être prélevé ?",
            options: ["Le type de livraison", "Le type de poste de livraison", "Le type d'échéance", "L'itinéraire"],
            answer: 1,
            explanation: "La pertinence pour le prélèvement est un réglage du type de poste de livraison (0VLP). Le type de livraison contrôle l'en-tête, le type d'échéance la pertinence pour la livraison.",
            concept: "Types de livraison et de poste de livraison",
          },
        ],
      })
      .done(),

    // ───────────── Semaine 7 · Jour 1 ─────────────
    ...day("m9", 7, 1)
      .lesson({
        title: "Facturation et détermination des comptes de produits",
        level: "intermediaire",
        min: 35,
        objective: "Créer une facture, expliquer son transfert en comptabilité et la détermination des comptes (VKOA).",
        content: `## La facture, fin du flux SD

| Niveau | Contenu | Table |
|---|---|---|
| En-tête | Payeur, date de facturation, société, devise, conditions de paiement | VBRK |
| Poste | Article, quantité facturée, valeur nette, référence à la livraison et à la commande | VBRP |

## Les types de facture

| Type | Usage |
|---|---|
| F2 | Facture |
| F8 | Facture pro forma (sans comptabilité) |
| G2 | Avoir |
| L2 | Note de débit |
| RE | Avoir pour retour |
| S1, S2 | Annulation de facture, d'avoir |
| IV | Facture inter-sociétés |

## Deux bases de facturation

- **Selon la livraison** (pertinence A dans le type de poste) : on facture ce qui a quitté le stock. Il faut la **sortie de marchandises**. Cas standard des biens.
- **Selon la commande** (pertinence B, C) : on facture sans livraison. Services, avoirs, notes de débit.

## Les transactions

| Transaction | Usage |
|---|---|
| **VF01** | Créer une facture pour une livraison ou une commande |
| **VF04** | **Échéancier de facturation** : tous les documents à facturer |
| VF06, job | Facturation en arrière-plan |
| VF02, VF03 | Modifier, afficher |
| **VF11** | Annuler : crée un document d'annulation |
| VF31 | Éditer les sorties (impression) |
| VFX3 | Factures **non transférées** en comptabilité |

En Fiori : Créer des documents de facturation, Gérer les documents de facturation.

## Regroupement et scission

Plusieurs livraisons peuvent être regroupées en **une facture** si les données d'en-tête sont identiques : payeur, date de facturation, conditions de paiement, incoterms. Si une seule diffère, SAP **scinde**. L'analyse de scission (dans VF01, journal) dit quelle zone diffère.

La **date de facturation** peut suivre un **calendrier de facturation** du client (facture en fin de mois).

## L'écriture comptable

À la sauvegarde, la facture est **transférée en comptabilité** :

| Compte | Débit | Crédit |
|---|---|---|
| Client (payeur), via son compte collectif | TTC | |
| Produits (ventes de marchandises) | | HT |
| Réductions sur ventes | Remises | |
| TVA collectée | | TVA |

Si le transfert échoue (compte manquant, période fermée), la facture existe dans SD mais pas en FI : elle apparaît dans **VFX3**, d'où on la relance après correction.

## La détermination des comptes de produits (VKOA)

Elle utilise la **technique des conditions**. Pour chaque ligne de prix, SAP cherche le compte avec :

| Critère | Source |
|---|---|
| Plan comptable | Société |
| Organisation commerciale | Facture |
| **Groupe d'imputation client** | Fiche du payeur, onglet Facturation (national, export, sociétés liées) |
| **Groupe d'imputation article** | Fiche article, vue Ventes 2 (marchandises, produits finis, services) |
| **Clé de compte** | Ligne du schéma de calcul (ERL produits, ERS réductions, ERF fret, MWS taxe) |

Séquence d'accès standard **KOFI**, du plus précis au plus général : avec les deux groupes d'imputation, puis le groupe client seul, puis le groupe article seul, puis seulement la clé de compte.

Paramétrage : SPRO, Administration des ventes, Fonctions de base, **Imputation et calcul des coûts, Détermination des comptes de produits**. La transaction **VKOA** affecte les comptes.

## Diagnostiquer

Dans la facture (VF02 ou VF03) : menu Environnement, **Analyse de la détermination des comptes**. Elle montre chaque accès et la zone manquante. Message classique : « Erreur dans la détermination des comptes : table T030K clé ... ».

## Paramétrage de la facturation

| Activité | T-code |
|---|---|
| Types de facture | VOFA |
| Copie livraison vers facture, commande vers facture | VTFL, VTFA |
| Motifs de blocage de facturation | OVV3 |
| Calendriers de facturation | OVBI et calendrier d'usine |`,
        keyPoints: [
          "Facture : VBRK et VBRP ; VF01 crée, VF04 liste les documents à facturer, VF11 annule.",
          "Facturation selon la livraison (après sortie de marchandises) ou selon la commande.",
          "Écriture : client au débit, produits et TVA au crédit.",
          "VKOA : plan comptable, organisation commerciale, groupes d'imputation client et article, clé de compte.",
          "VFX3 liste les factures non transférées en comptabilité.",
        ],
      })
      .exercise({
        title: "Facturer Bati Sud et réparer une facture non transférée",
        level: "intermediaire",
        min: 40,
        objective: "Créer la facture de la livraison, lire l'écriture et diagnostiquer un échec de détermination de compte.",
        context: `La livraison de **80 Disjoncteurs 16A** à Bati Sud est sortie du stock. Prix 66 MAD, remise client 2 %, TVA 20 %, pas de fret.

Après facturation, la comptabilité vous signale une autre facture, pour le client **Sahel Trading** (export), bloquée dans VFX3 avec le message « Erreur dans la détermination des comptes ».`,
        steps: [
          "Calculez le montant attendu : brut, remise, net, TVA, TTC.",
          "VF04 : sélectionnez les livraisons à facturer de Bati Sud, ou VF01 avec le numéro de livraison. Enregistrez.",
          "VF03 : bouton Comptabilité pour afficher la pièce comptable. Relevez l'écriture.",
          "Affichez le flux de documents complet depuis la commande.",
          "Dans VF03, menu Environnement, Analyse de la détermination des comptes : relevez les critères utilisés pour la clé ERL.",
          "Cas Sahel Trading : listez les causes possibles et l'ordre de vérification.",
          "Décrivez comment relancer le transfert après correction.",
        ],
        deliverable: "Le numéro de facture, l'écriture comptable et la fiche de diagnostic du cas Sahel Trading.",
        solution: `## Montants

| Ligne | Calcul | Valeur |
|---|---|---|
| Brut | 80 × 66 | 5 280,00 |
| Remise 2 % | | −105,60 |
| Net | | 5 174,40 |
| TVA 20 % | | 1 034,88 |
| TTC | | **6 209,28** |

## Écriture

| Compte | Clé | Débit | Crédit |
|---|---|---|---|
| Client Bati Sud | | 6 209,28 | |
| Ventes de marchandises | ERL | | 5 280,00 |
| Réductions sur ventes | ERS | 105,60 | |
| TVA collectée | MWS | | 1 034,88 |

## Flux complet

Offre, Commande, Livraison, Sortie de marchandises, **Facture**, **Pièce comptable** (statut : non rapprochée, en attente du paiement).

## Cas Sahel Trading

| Ordre | Vérification | Où |
|---|---|---|
| 1 | Lire l'analyse de la détermination des comptes : quelle clé, quel accès échoue | VF02, Environnement |
| 2 | Groupe d'imputation client du payeur : vide ou valeur « export » | BP, FLCU01, onglet Facturation |
| 3 | Groupe d'imputation article | Fiche article, vue Ventes 2 |
| 4 | Ligne VKOA pour cette combinaison | VKOA, tables de la séquence KOFI |
| 5 | Clé de compte présente sur la ligne du schéma de calcul | V/08 |

Cause la plus probable : le client export a le groupe d'imputation **02 (étranger)** et aucune ligne VKOA n'existe pour 02 avec la clé ERL. Correction : demander à la finance le compte des ventes à l'export et l'ajouter dans VKOA. Si le champ est simplement vide dans la fiche client, corriger la donnée de base ne suffit pas pour la facture existante : il faut le renseigner aussi dans la facture (ou l'annuler et la recréer).

## Relancer

**VFX3** : sélectionner la facture, bouton Transférer en comptabilité. Ou VF02, menu Document de facturation, Transférer en comptabilité.

> Symétrie à retenir : OBYC pour MM, VKOA pour SD. Dans les deux cas, le message d'erreur donne la clé à chercher, et la finance fournit le compte.`,
      })
      .quiz({
        title: "Quiz : facturation",
        level: "intermediaire",
        min: 10,
        objective: "Valider la facturation et la détermination des comptes de produits.",
        questions: [
          {
            question: "Quelle transaction liste tous les documents prêts à être facturés ?",
            options: ["VF01", "VF04", "VF11", "VFX3"],
            answer: 1,
            explanation: "VF04 est l'échéancier de facturation. VF01 crée une facture pour un document précis, VF11 annule une facture, VFX3 liste les factures non transférées en comptabilité.",
            concept: "Transactions de facturation",
          },
          {
            question: "Quels critères entrent dans la détermination des comptes de produits ?",
            options: ["Classe de valorisation et clé d'opération", "Plan comptable, organisation commerciale, groupes d'imputation client et article, clé de compte", "Condition d'expédition et groupe de chargement", "Type de MRP et type de poste"],
            answer: 1,
            explanation: "VKOA utilise le plan comptable, l'organisation commerciale, les groupes d'imputation du client et de l'article et la clé de compte. Classe de valorisation et clé d'opération appartiennent à OBYC (MM).",
            concept: "Détermination des comptes de produits (VKOA)",
          },
          {
            question: "Que faut-il avant de pouvoir facturer un poste standard TAN ?",
            options: ["Le paiement du client", "La sortie de marchandises de la livraison", "La libération de la commande d'achat", "Un avoir"],
            answer: 1,
            explanation: "TAN est facturé selon la livraison : la sortie de marchandises doit être comptabilisée. Le paiement vient après la facture ; la commande d'achat et l'avoir n'ont pas de rapport.",
            concept: "Facturation selon la livraison",
          },
          {
            question: "Une facture SD existe mais aucune pièce comptable n'a été créée. Où la retrouver pour la relancer ?",
            options: ["VF04", "VFX3", "VL06O", "VA05"],
            answer: 1,
            explanation: "VFX3 liste les factures bloquées pour le transfert en comptabilité. VF04 liste ce qui reste à facturer, VL06O les livraisons, VA05 les commandes.",
            concept: "Transfert en comptabilité (VFX3)",
          },
        ],
      })
      .done(),

    // ───────────── Semaine 7 · Jour 2 ─────────────
    ...day("m9", 7, 2)
      .lesson({
        title: "Retours, avoirs, gestion du crédit et O2C de bout en bout",
        level: "intermediaire",
        min: 30,
        objective: "Traiter les réclamations, expliquer le contrôle de crédit et présenter l'O2C complet.",
        content: `## Les réclamations

| Cas | Flux | Types standard |
|---|---|---|
| **Retour de marchandise** | Commande de retour, livraison de retour, **entrée** de marchandises, avoir | RE ; livraison LR ; mouvement **651** (ou 653, 655) ; facture RE |
| **Avoir sans retour** (erreur de prix) | Demande d'avoir, avoir | CR ; facture G2 |
| **Note de débit** (sous-facturation) | Demande de note de débit, note de débit | DR ; facture L2 |
| **Annulation de facture** | Document d'annulation | VF11 ; S1 |
| **Correction de facture** | Demande de correction avec lignes avoir et débit | RK |

Ces documents se créent **en référence à la facture** d'origine (contrôle de copie VTAF) : prix et quantités sont repris, et le lien apparaît dans le flux de documents.

Points de contrôle habituels :

- Les demandes d'avoir sont créées avec un **blocage de facturation** par défaut : un responsable doit le lever (VKM3 ou dans le document, ou liste V23). C'est une forme d'approbation.
- Le **motif de commande** (retour pour défaut, erreur de livraison) alimente les statistiques qualité.
- À l'entrée du retour, le stock arrive en **stock de retours bloqué** (651) puis est transféré vers le stock libre (453) ou mis au rebut.

S/4HANA propose aussi la **gestion avancée des retours** (ARM), qui enchaîne inspection, décision logistique et remboursement.

## La gestion du crédit

But : ne pas livrer un client qui ne paie pas. Dans S/4HANA, la gestion du crédit SD d'ECC (FD32, VKM1) est remplacée par **SAP Credit Management** (FSCM).

| Élément | Où |
|---|---|
| Limite de crédit, classe de risque, règle de contrôle | BP, rôle **UKM000**, par **segment de crédit** (UKM_BP) |
| Engagement | Commandes ouvertes + livraisons ouvertes + factures non transférées + postes clients non soldés |
| Moment du contrôle | Commande, livraison, sortie de marchandises (paramétrage) |
| Déclencheur | Dépassement de limite, retard de paiement, relance la plus ancienne, date de révision dépassée |
| Résultat | Le document reçoit un **statut de crédit bloqué** : pas de livraison |
| Libération | **UKM_CASE** ou Gérer les documents de vente bloqués (ex-VKM1) par le crédit manager |

Paramétrage SD : affecter un **groupe de crédit** aux types de commande et de livraison, et définir le **contrôle de crédit automatique** (**OVA8**) par domaine de contrôle des crédits, classe de risque et groupe de crédit. Le type de poste doit être marqué **actif pour le crédit**, et la ligne du schéma de calcul portant la valeur doit avoir le sous-total **A**.

## L'O2C de bout en bout

| Étape | Transaction | Table | Écriture | Paramétrage clé |
|---|---|---|---|---|
| Offre | VA21 | VBAK, VBAP | Aucune | VOV8 |
| Commande | VA01 | VBAK, VBAP, VBEP | Aucune | VOV8, VOV7, VOV6, tarification, ATP, crédit |
| Livraison | VL01N | LIKP, LIPS | Aucune | 0VLK, 0VLP, déterminations d'expédition |
| Sortie de marchandises | VL02N | MATDOC | Coût des ventes à stock | Type d'échéance (601), OBYC GBB VAX |
| Facture | VF01 | VBRK, VBRP | Client à produits et TVA | VOFA, VTFL, VKOA |
| Encaissement | F-28 | ACDOCA | Banque à client | FI |

Le fil rouge : le **flux de documents** (VBFA).

## Présenter l'O2C en 2 minutes

« L'Order-to-Cash commence par la commande client. À la saisie, SAP reprend les données du client et de l'article, calcule le prix par la technique des conditions, vérifie la disponibilité et le crédit. Quand la date d'expédition approche, on crée la livraison ; le magasin prélève, puis comptabilise la sortie de marchandises : le stock diminue et le coût des ventes est comptabilisé. La facture est ensuite créée à partir de la livraison ; elle génère la créance client et le chiffre d'affaires en comptabilité, les comptes étant déterminés automatiquement. Le paiement du client solde la créance. Le flux de documents relie toutes ces étapes. »

## Diagnostic rapide SD

| Symptôme | Première vérification |
|---|---|
| Client non utilisable | Rôle FLCU01 pour le domaine commercial |
| Pas de prix | Analyse des conditions ; OVKK |
| Quantité non confirmée | Contrôle de disponibilité, CO09, MD04 |
| Pas de livraison possible | Incomplétude, blocage de livraison, statut de crédit, échéance non confirmée |
| Pas de poste d'expédition | Condition d'expédition, groupe de chargement, OVL2 |
| Pas de facture possible | Sortie de marchandises non faite, blocage de facturation, contrôle de copie |
| Pas de pièce comptable | VFX3, analyse VKOA |`,
        keyPoints: [
          "Retour : commande RE, livraison LR, entrée 651, avoir. Avoir sans retour : demande CR, avoir G2.",
          "Les réclamations se créent en référence à la facture ; un blocage de facturation sert d'approbation.",
          "Crédit dans S/4HANA : FSCM, rôle UKM000, contrôle paramétré dans OVA8, libération par le crédit manager.",
          "O2C : commande, livraison, sortie de marchandises, facture, encaissement.",
          "Savoir présenter l'O2C en 2 minutes et diagnostiquer avec le flux de documents.",
        ],
      })
      .exercise({
        kind: "simulation",
        title: "Gérer une réclamation client de bout en bout",
        level: "intermediaire",
        min: 45,
        objective: "Choisir et dérouler le bon processus pour trois réclamations.",
        context: `## Bati Sud appelle, mécontent

Sur la facture des 80 disjoncteurs :

1. « **5 pièces sont défectueuses**. Je vous les renvoie et je veux être remboursé. »
2. « Vous m'avez facturé **66 MAD** alors que nous avions convenu **64 MAD** pour cette commande. »
3. Le lendemain, il passe une nouvelle commande de 40 000 MAD. Elle est **bloquée** : son encours dépasse sa limite de crédit de 30 000 MAD, et une facture de 12 000 MAD est échue depuis 20 jours.`,
        steps: [
          "Réclamation 1 : nommez le processus, les documents, les transactions et les mouvements de stock.",
          "Réclamation 1 : donnez les écritures comptables du retour et de l'avoir (prix 66, remise 2 %, coût 53).",
          "Réclamation 2 : nommez le processus et calculez le montant de l'avoir, hors taxes et TTC, pour les 80 pièces.",
          "Réclamation 2 : indiquez ce qu'il faut corriger pour que l'erreur ne se reproduise pas.",
          "Situation 3 : expliquez au vendeur pourquoi la commande est bloquée et qui peut la débloquer.",
          "Situation 3 : rédigez ce que le vendeur peut dire au client.",
          "Si vous avez un système, réalisez la réclamation 1 de bout en bout.",
        ],
        deliverable: "Trois fiches de traitement avec documents, transactions, montants et réponse au client.",
        solution: `## Réclamation 1 : retour de 5 pièces

| Étape | Transaction | Document |
|---|---|---|
| Commande de retour, en référence à la facture, 5 pièces, motif « défaut qualité » | VA01, type RE | Poste REN, blocage de facturation par défaut |
| Livraison de retour | VL01N | Type LR |
| Entrée de marchandises du retour | VL02N | Mouvement **651**, stock de retours |
| Décision : rebut (551) ou remise en stock libre (453) | MIGO | |
| Levée du blocage puis avoir | VF01 | Facture RE |

**Écriture de l'entrée en retour** (5 × 53 = 265) : en standard, le mouvement 651 place les pièces en stock de retours **non valorisé** ; la valorisation intervient au transfert vers le stock libre (453) : débit stock 265, crédit coût des ventes 265. Si les pièces sont mises au rebut, il n'y a pas de remise en stock valorisé.

**Écriture de l'avoir** : brut 5 × 66 = 330 ; remise 2 % = 6,60 ; net 323,40 ; TVA 64,68 ; TTC 388,08.

| Compte | Débit | Crédit |
|---|---|---|
| Ventes de marchandises | 330,00 | |
| Réductions sur ventes | | 6,60 |
| TVA collectée | 64,68 | |
| Client Bati Sud | | 388,08 |

## Réclamation 2 : erreur de prix

Processus : **demande d'avoir** (VA01, type CR) en référence à la facture, puis **avoir** G2 après levée du blocage. Pas de mouvement de stock.

Montant : écart de 2 MAD × 80 = 160 MAD brut ; la remise de 2 % s'applique aussi : 160 − 3,20 = **156,80 HT** ; TVA 31,36 ; **188,16 TTC**.

Prévention : le prix convenu n'était dans aucune fiche de condition. Créer la fiche client et article à 64 MAD avec ses dates de validité, ou si le prix était exceptionnel, le saisir dans la commande avec une condition manuelle. La cause est une donnée de base, pas la facturation.

## Situation 3 : blocage crédit

Explication : l'engagement du client (factures ouvertes, livraisons, commandes en cours, plus la nouvelle commande de 40 000) dépasse sa limite de 30 000, et il a un poste **échu**. La règle de contrôle paramétrée pose un **statut de crédit bloqué** : aucune livraison n'est possible.

Seul le **crédit manager** (comptabilité clients) peut libérer le document, augmenter la limite, ou refuser. Le vendeur ne peut pas le faire, et c'est voulu : séparation des rôles.

Ce que le vendeur peut dire : « Votre commande est bien enregistrée. Elle est en attente de validation financière, car une facture de 12 000 MAD est échue depuis 20 jours. Dès son règlement, ou après accord de notre service crédit, nous lançons la livraison. Je transmets votre dossier aujourd'hui. »

> Trois réclamations, trois processus : retour avec stock, avoir sans stock, blocage crédit. Demandez toujours d'abord : « La marchandise revient-elle ? »`,
        tips: ["Ne modifiez jamais une facture comptabilisée pour corriger un prix : on corrige par avoir ou par annulation et refacturation."],
      })
      .quiz({
        title: "Quiz bilan SD",
        level: "intermediaire",
        min: 15,
        objective: "Vérifier la maîtrise d'ensemble du cycle Order-to-Cash.",
        questions: [
          {
            question: "Dans quel ordre se déroule l'O2C standard ?",
            options: ["Commande, facture, livraison, sortie de marchandises", "Commande, livraison, sortie de marchandises, facture", "Livraison, commande, facture, sortie de marchandises", "Offre, facture, commande, livraison"],
            answer: 1,
            explanation: "La commande précède la livraison, puis la sortie de marchandises, puis la facture et l'encaissement. Pour un poste standard, on ne facture qu'après la sortie de marchandises.",
            concept: "Cycles P2P et O2C",
          },
          {
            question: "Un client renvoie des marchandises défectueuses. Quel type de commande standard utilise-t-on ?",
            options: ["CR", "RE", "DR", "OR"],
            answer: 1,
            explanation: "RE est la commande de retour, suivie d'une livraison de retour et d'un avoir. CR est une demande d'avoir sans retour de marchandise, DR une demande de note de débit, OR une commande standard.",
            concept: "Retours et avoirs",
          },
          {
            question: "Dans S/4HANA, où gère-t-on la limite de crédit d'un client ?",
            options: ["FD32", "Dans le Business Partner, rôle gestion du crédit (UKM_BP)", "VK11", "Dans le type de commande"],
            answer: 1,
            explanation: "S/4HANA utilise SAP Credit Management : la limite est dans le BP, rôle UKM000, par segment de crédit. FD32 est l'ancienne transaction ECC. VK11 gère les prix, le type de commande ne porte que le groupe de crédit.",
            concept: "Gestion du crédit",
          },
          {
            question: "À quel moment le chiffre d'affaires est-il comptabilisé dans le flux standard ?",
            options: ["À la commande", "À la livraison", "À la sortie de marchandises", "À la facture"],
            answer: 3,
            explanation: "La facture crée l'écriture client à produits. La sortie de marchandises comptabilise le coût des ventes, pas le chiffre d'affaires. Commande et livraison n'ont pas d'écriture.",
            concept: "Impact comptable des documents logistiques",
          },
          {
            question: "Pourquoi les demandes d'avoir sont-elles souvent créées avec un blocage de facturation ?",
            options: ["Pour empêcher la livraison", "Pour qu'un responsable valide avant l'émission de l'avoir", "Pour recalculer les prix", "Pour contrôler le crédit"],
            answer: 1,
            explanation: "Le blocage de facturation par défaut joue le rôle d'approbation : l'avoir n'est émis qu'après levée du blocage par une personne habilitée. Il n'a pas d'effet sur la livraison, les prix ou le crédit.",
            concept: "Retours et avoirs",
          },
        ],
      })
      .done(),
  ],
  useCases: [
    {
      id: "m9-uc1",
      moduleId: "m9",
      title: "Des factures bloquées en fin de mois",
      client: "Distributeur pharmaceutique",
      situation: "À chaque clôture, 200 à 300 factures restent dans VFX3. Le chiffre d'affaires du mois est sous-évalué et la finance doit les traiter en urgence.",
      challenge: "Supprimer la cause plutôt que traiter la liste chaque mois.",
      approach: [
        "Classer les erreurs de VFX3 : 70 % de groupes d'imputation manquants sur de nouveaux clients et articles.",
        "Rendre le groupe d'imputation obligatoire à la création, par la sélection des zones et l'incomplétude.",
        "Ajouter des lignes génériques dans VKOA pour les cas par défaut, en accord avec la finance.",
        "Planifier un contrôle quotidien de VFX3 plutôt que mensuel.",
      ],
      outcome: "Moins de 10 factures par mois en erreur, traitées le jour même.",
      lesson: "Une erreur en fin de flux a presque toujours sa cause au début : dans les données de base.",
    },
    {
      id: "m9-uc2",
      moduleId: "m9",
      title: "Livrer malgré tout : la tentation de contourner le crédit",
      client: "Négoce de matériaux",
      situation: "Les vendeurs demandent au support de « débloquer » les commandes en blocage crédit pour ne pas perdre de ventes. Les impayés augmentent.",
      challenge: "Tenir la règle de gestion tout en gardant des délais de réponse acceptables.",
      approach: [
        "Refuser tout déblocage par le support : la libération appartient au crédit manager.",
        "Mesurer le délai moyen de traitement d'un blocage : 3 jours.",
        "Mettre en place une liste de travail quotidienne et des règles de libération automatique pour les petits dépassements.",
        "Donner aux vendeurs la visibilité de l'encours client dans leur app.",
      ],
      outcome: "Délai de décision ramené à 4 heures, impayés en baisse.",
      lesson: "Le consultant protège la séparation des rôles. On accélère le processus, on ne le contourne pas.",
    },
  ],
  glossary: [
    { term: "Livraison sortante (Outbound Delivery)", definition: "Document d'expédition créé à partir de la commande client, base du prélèvement et de la sortie de marchandises.", moduleId: "m9" },
    { term: "Prélèvement (Picking)", definition: "Action de sortir la marchandise du stock pour préparer une livraison.", moduleId: "m9" },
    { term: "Sortie de marchandises (PGI)", definition: "Comptabilisation du départ de la marchandise : le stock diminue et le coût des ventes est enregistré.", moduleId: "m9" },
    { term: "Itinéraire (Route)", definition: "Trajet entre le poste d'expédition et le client, porteur du délai de transit.", moduleId: "m9" },
    { term: "Condition d'expédition", definition: "Champ de la fiche client exprimant le mode de livraison ; sert à déterminer le poste d'expédition et l'itinéraire.", moduleId: "m9" },
    { term: "Groupe de chargement", definition: "Champ de la fiche article utilisé pour déterminer le poste d'expédition.", moduleId: "m9" },
    { term: "Facture (Billing Document)", definition: "Document SD qui facture le client et génère l'écriture comptable de vente.", moduleId: "m9" },
    { term: "Échéancier de facturation (VF04)", definition: "Liste des livraisons et commandes prêtes à être facturées.", moduleId: "m9" },
    { term: "VKOA", definition: "Transaction d'affectation des comptes de produits pour la facturation SD.", moduleId: "m9" },
    { term: "Groupe d'imputation", definition: "Champ du client et de l'article utilisé pour déterminer le compte de produits.", moduleId: "m9" },
    { term: "Avoir (Credit Memo)", definition: "Document de facturation qui crédite le client, après un retour ou une erreur de prix.", moduleId: "m9" },
    { term: "Gestion du crédit (FSCM)", definition: "Fonction S/4HANA qui contrôle l'encours des clients et bloque les documents en cas de dépassement.", moduleId: "m9" },
    { term: "Facture pro forma", definition: "Facture sans effet comptable, utilisée par exemple pour les formalités d'export.", moduleId: "m9" },
  ],
  faq: [
    { q: "Pourquoi le coût des ventes et le chiffre d'affaires ne sont-ils pas comptabilisés au même moment ?", a: "Le coût des ventes naît à la sortie de marchandises, quand le stock quitte l'entreprise. Le chiffre d'affaires naît à la facture. Si la facturation suit de près la sortie de marchandises, le décalage est négligeable ; sinon, la finance le traite à la clôture.", moduleId: "m9" },
    { q: "Peut-on modifier une facture après sa création ?", a: "Très peu : la date de facturation et quelques textes, tant qu'elle n'est pas transférée en comptabilité. Pour corriger des prix ou des quantités, on annule (VF11) et on refacture, ou on émet un avoir.", moduleId: "m9" },
    { q: "Qu'est-ce qu'une facture pro forma ?", a: "Un document de type F8 (ou F5 pour une commande) qui ressemble à une facture mais ne crée aucune écriture. Elle sert aux douanes ou à informer le client avant l'expédition.", moduleId: "m9" },
  ],
};
