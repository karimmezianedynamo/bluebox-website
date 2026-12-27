import type { ModuleContent } from "../types";
import { day } from "./h";

export const m3: ModuleContent = {
  moduleId: "m3",
  activities: [
    // ───────────── Semaine 2 · Jour 1 ─────────────
    ...day("m3", 2, 1)
      .lesson({
        title: "La fiche article et ses vues",
        level: "debutant",
        min: 30,
        objective: "Comprendre la structure de la fiche article, le rôle du type d'article et les vues utiles à MM et SD.",
        content: `## Une fiche, plusieurs vues

La **fiche article** (Material Master) décrit tout ce que l'entreprise achète, stocke, fabrique ou vend. C'est la donnée de base la plus partagée de SAP : chaque service y trouve sa **vue**.

| Vue | Service | Niveau de structure | Champs importants |
|---|---|---|---|
| Données de base 1 et 2 | Tous | Mandant | Désignation, unité de base, groupe de marchandises, poids |
| Achats | Achats | Division | Groupe d'acheteurs, unité de commande, clé de valeurs d'achat |
| MRP 1 à 4 | Planification | Division | Type de MRP, taille de lot, délai de livraison, stock de sécurité |
| Stockage général | Magasin | Division, magasin | Emplacement, conditions de stockage |
| Comptabilité 1 | Finance | Périmètre de valorisation | Classe de valorisation, code prix (S ou V), prix |
| Ventes : org. commerciale 1 et 2 | Ventes | Organisation commerciale, canal | Division de livraison, unité de vente, groupe de types de poste, classification fiscale |
| Ventes : générales, division | Expédition | Division | Contrôle de disponibilité, groupe de chargement, groupe de transport |

Conséquence pratique : un article existe **par niveau**. Si la vue Achats n'est pas créée pour la division TNG1, on ne peut pas le commander pour TNG1. « Étendre un article » veut dire créer ses vues pour une nouvelle division ou un nouveau domaine commercial, toujours avec **MM01**.

## Les transactions

- **MM01** créer ou étendre, **MM02** modifier, **MM03** afficher.
- **MM60** liste d'articles, **MMBE** synthèse des stocks.
- App Fiori : Gérer les données de base produit.

## Le type d'article, pièce maîtresse

Le **type d'article** se choisit à la création et pilote presque tout :

| Type | Signification | Particularité |
|---|---|---|
| ROH | Matière première | Achetée, jamais vendue : pas de vue Ventes |
| HALB | Produit semi-fini | Fabriqué et consommé |
| FERT | Produit fini | Fabriqué et vendu |
| HAWA | Marchandise | Achetée et revendue en l'état |
| DIEN | Prestation de service | Pas de stock |
| NLAG | Article non stocké | Consommé à la réception |
| VERP | Emballage | |

Le type d'article contrôle : les **vues** proposées, la **tranche de numéros** (interne ou externe), l'approvisionnement autorisé (achat, fabrication), la mise à jour **quantité et valeur** par périmètre de valorisation, et les **classes de valorisation** permises.

## Paramétrage associé

| Activité | T-code |
|---|---|
| Définir les types d'article | OMS2 |
| Tranches de numéros par type | MMNR |
| Groupes de marchandises | OMSF |
| Sélection de zones (obligatoire, facultatif, masqué) | OMSR, OMS9 |
| Créer les périodes de la société | MMPV (clôture de période) |

Les tables : **MARA** (général), **MAKT** (désignations), **MARC** (division), **MARD** (magasin), **MBEW** (valorisation), **MVKE** (ventes).`,
        keyPoints: [
          "La fiche article est organisée en vues, chacune rattachée à un niveau de structure.",
          "Étendre un article = créer ses vues pour une nouvelle division ou un nouveau domaine commercial (MM01).",
          "Le type d'article (ROH, HALB, FERT, HAWA, DIEN) pilote les vues, la numérotation et la valorisation.",
          "Vue Comptabilité 1 : classe de valorisation et code prix S (standard) ou V (moyen pondéré).",
          "Tables : MARA, MARC, MARD, MBEW, MVKE.",
        ],
      })
      .exercise({
        title: "Créer une marchandise de négoce complète",
        level: "debutant",
        min: 35,
        objective: "Créer un article HAWA avec les vues nécessaires pour l'acheter, le stocker et le vendre.",
        context: `Atlas Distribution veut référencer un nouveau produit acheté et revendu en l'état : **Disjoncteur 16A**, unité **pièce**, poids 120 g, acheté environ 45 MAD, revendu environ 70 MAD.

Vous travaillez en division 1710, magasin 171A, organisation commerciale 1710, canal 10 (adaptez à votre système). Sans système, remplissez le tableau du livrable sur papier.`,
        steps: [
          "Lancez MM01, secteur d'activité Commerce, type d'article HAWA.",
          "Sélectionnez les vues : Données de base 1, Ventes org. commerciale 1 et 2, Ventes générales/division, Achats, MRP 1, Stockage général 1, Comptabilité 1.",
          "Renseignez les niveaux de structure : division, magasin, organisation commerciale, canal.",
          "Données de base 1 : désignation, unité de base PC, groupe de marchandises, poids brut et net.",
          "Ventes : division de livraison, classification fiscale, groupe de types de poste NORM, contrôle de disponibilité 02, groupe de transport et groupe de chargement.",
          "Achats : groupe d'acheteurs. MRP 1 : type de MRP PD ou ND selon le besoin.",
          "Comptabilité 1 : classe de valorisation des marchandises (3100 en standard), code prix V, prix moyen pondéré 45.",
          "Sauvegardez puis vérifiez dans MM03 et dans SE16N, tables MARA, MARC, MBEW.",
        ],
        deliverable: "Le numéro d'article créé et un tableau listant, pour chaque vue, deux champs que vous avez renseignés et leur utilité.",
        solution: `## Points de contrôle

| Vue | Champ | Valeur | Utilité |
|---|---|---|---|
| Données de base 1 | Unité de base | PC | Unité dans laquelle le stock est géré |
| Données de base 1 | Groupe de marchandises | selon votre système | Regroupement pour les achats et les statistiques |
| Ventes org. comm. 1 | Division de livraison | 1710 | Proposée dans le poste de commande client |
| Ventes org. comm. 1 | Classification fiscale | 1 (taxable) | Sert à déterminer la TVA |
| Ventes org. comm. 2 | Groupe de types de poste | NORM | Sert à déterminer le type de poste dans la commande |
| Ventes générales | Contrôle de disponibilité | 02 | Déclenche le contrôle de disponibilité |
| Ventes générales | Groupe de chargement, groupe de transport | 0001 | Servent à déterminer le poste d'expédition et l'itinéraire |
| Achats | Groupe d'acheteurs | 001 | Proposé dans les demandes et commandes |
| Comptabilité 1 | Classe de valorisation | 3100 | Lien vers les comptes de stock |
| Comptabilité 1 | Code prix | V | Prix moyen pondéré, recalculé à chaque entrée |

## Erreurs fréquentes

- **Oublier la vue Comptabilité** : l'entrée de marchandises sera refusée (« les données de comptabilité ne sont pas gérées »).
- **Oublier le groupe de chargement ou de transport** : la commande client ne trouvera pas de poste d'expédition.
- **Choisir le code prix S pour une marchandise achetée** : chaque écart de prix d'achat ira en compte d'écart au lieu d'ajuster le stock.

> Les marchandises et matières achetées sont en général au prix moyen pondéré (V). Les produits fabriqués sont au prix standard (S).`,
      })
      .quiz({
        title: "Quiz : fiche article",
        level: "debutant",
        min: 10,
        objective: "Valider les vues, les niveaux et le rôle du type d'article.",
        questions: [
          {
            question: "Un acheteur ne peut pas commander l'article A100 pour la division CAS1, alors qu'il le commande pour TNG1. Quelle est la cause la plus probable ?",
            options: ["L'article est bloqué au niveau mandant", "L'article n'est pas étendu à la division CAS1", "Le fournisseur n'existe pas", "Le type d'article interdit l'achat"],
            answer: 1,
            explanation: "Les vues Achats, MRP et Comptabilité sont gérées par division. Si elles n'existent pas pour CAS1, il faut étendre l'article avec MM01. Un blocage mandant ou un type d'article interdisant l'achat empêcheraient aussi la commande pour TNG1.",
            concept: "Extension d'un article par niveau de structure",
          },
          {
            question: "Quel type d'article standard correspond à une marchandise achetée puis revendue en l'état ?",
            options: ["ROH", "FERT", "HAWA", "DIEN"],
            answer: 2,
            explanation: "HAWA est la marchandise de négoce. ROH est une matière première (achetée, non vendue), FERT un produit fini fabriqué, DIEN une prestation de service.",
            concept: "Types d'article",
          },
          {
            question: "Dans quelle vue trouve-t-on la classe de valorisation ?",
            options: ["Données de base 1", "Achats", "MRP 1", "Comptabilité 1"],
            answer: 3,
            explanation: "La classe de valorisation, le code prix et le prix se trouvent dans la vue Comptabilité 1, au niveau du périmètre de valorisation. Les autres vues ne portent aucune donnée de valorisation.",
            concept: "Vue Comptabilité et valorisation",
          },
          {
            question: "Lequel de ces éléments n'est PAS contrôlé par le type d'article ?",
            options: ["Les vues disponibles", "La tranche de numéros", "Le prix de vente au client", "La mise à jour en quantité et en valeur"],
            answer: 2,
            explanation: "Le prix de vente vient des conditions de prix SD. Le type d'article contrôle les vues, la numérotation, le type d'approvisionnement et la mise à jour quantité/valeur.",
            concept: "Rôle du type d'article",
          },
        ],
      })
      .done(),

    // ───────────── Semaine 2 · Jour 2 ─────────────
    ...day("m3", 2, 2)
      .lesson({
        title: "Le Business Partner fournisseur",
        level: "debutant",
        min: 25,
        objective: "Créer un fournisseur dans BP avec les bons rôles et comprendre le lien avec la comptabilité.",
        content: `## Un partenaire, plusieurs rôles

Dans S/4HANA, toute personne ou entreprise avec laquelle on traite est un **Business Partner (BP)**. Un même BP peut être fournisseur et client. On lui ajoute des **rôles** selon l'usage.

| Rôle BP | Nom | Niveau | Contenu |
|---|---|---|---|
| 000000 | Partenaire général | Mandant | Nom, adresse, langue, coordonnées bancaires, numéros fiscaux |
| FLVN00 | Fournisseur (comptabilité) | Société | Compte collectif, conditions de paiement, mode de paiement |
| FLVN01 | Fournisseur (achats) | Organisation d'achats | Devise de commande, conditions de paiement achats, incoterms, contrôle factures basé sur l'entrée de marchandises |

Pour passer une commande, il faut le rôle **FLVN01** sur la bonne organisation d'achats. Pour comptabiliser une facture, il faut **FLVN00** sur la bonne société.

## Les champs qui comptent

- **Compte collectif** (rôle FLVN00) : compte du grand livre sur lequel les factures du fournisseur sont cumulées. C'est le pont entre la comptabilité auxiliaire et la comptabilité générale.
- **Conditions de paiement** : par exemple 30 jours fin de mois. Présentes côté société et côté achats ; la commande reprend celles des achats.
- **Devise de commande** et **incoterms** : proposés dans chaque commande.
- **Contrôle de facture basé sur l'EM** : la facture ne peut être saisie que pour des quantités réceptionnées.
- **Fonctions partenaires** : fournisseur de la commande (VN), fournisseur de la marchandise (WL), émetteur de facture (RS).

## Groupement BP et groupe de comptes

À la création, on choisit un **groupement BP**. Il détermine la tranche de numéros du BP. Grâce à l'intégration **CVI** (Customer Vendor Integration), le système crée en arrière-plan la fiche fournisseur classique (tables LFA1, LFB1, LFM1) avec un **groupe de comptes** fournisseur. Le groupe de comptes contrôle la sélection des zones et la numérotation côté fournisseur.

| Activité de paramétrage | Où |
|---|---|
| Tranches de numéros et groupements BP | Composantes multi-applications, Partenaire SAP |
| Groupes de comptes fournisseur | Comptabilité financière, Comptabilité fournisseurs |
| Affectation des numéros BP et fournisseur (CVI) | Données de base, Synchronisation |

> Bonne pratique : faire en sorte que le numéro du BP et celui du fournisseur soient identiques (« même numéro »). Cela évite beaucoup de confusion en support.

Tables : **BUT000** (BP général), **LFA1** (fournisseur général), **LFB1** (société), **LFM1** (organisation d'achats).`,
        keyPoints: [
          "Dans S/4HANA, le fournisseur se crée dans BP.",
          "Rôle FLVN00 pour la comptabilité (par société), FLVN01 pour les achats (par organisation d'achats).",
          "Le compte collectif relie le fournisseur au grand livre.",
          "Le groupement BP pilote la numérotation ; CVI crée la fiche fournisseur en arrière-plan.",
          "Tables : BUT000, LFA1, LFB1, LFM1.",
        ],
      })
      .exercise({
        title: "Créer un fournisseur et diagnostiquer un rôle manquant",
        level: "debutant",
        min: 30,
        objective: "Créer un BP fournisseur complet et reconnaître les messages d'erreur liés à un rôle manquant.",
        context: `Atlas Distribution référence un nouveau fournisseur : **Électro Fournitures SARL**, Casablanca, paiement à 30 jours, devise MAD, incoterms FCA Casablanca.

Deux jours plus tard, un acheteur vous appelle : « Je ne peux pas créer de commande pour ce fournisseur avec l'organisation d'achats 1720, alors que ça marche avec 1710. »`,
        steps: [
          "Dans BP, créez une organisation avec le groupement fournisseur de votre système.",
          "Rôle Partenaire général : nom, adresse, langue.",
          "Ajoutez le rôle FLVN00, bouton Société : société 1710, compte collectif fournisseurs, conditions de paiement.",
          "Ajoutez le rôle FLVN01, bouton Achats : organisation d'achats 1710, devise MAD, conditions de paiement, incoterms, cochez le contrôle de facture basé sur l'EM.",
          "Sauvegardez et vérifiez dans SE16N les tables LFA1, LFB1, LFM1.",
          "Analysez l'appel de l'acheteur : quelle est la cause et que faites-vous ?",
        ],
        deliverable: "Le numéro du BP, les trois tables vérifiées, et la réponse à l'acheteur en 3 lignes.",
        solution: `## Vérifications

- **LFA1** : une ligne avec le numéro du fournisseur (données générales).
- **LFB1** : une ligne pour la société 1710, avec le compte collectif (zone AKONT).
- **LFM1** : une ligne pour l'organisation d'achats 1710, avec la devise (WAERS).

## Réponse à l'acheteur

Le fournisseur n'existe que pour l'organisation d'achats 1710. Le message typique est « Fournisseur X non créé pour l'organisation d'achats 1720 ». Il faut ouvrir le BP en modification, rôle FLVN01, bouton Achats, et ajouter l'organisation d'achats 1720 avec ses données (devise, conditions de paiement).

« Le fournisseur est créé pour l'organisation 1710 seulement. Je l'étends à 1720 aujourd'hui avec les mêmes conditions. Pouvez-vous me confirmer que les conditions de paiement sont identiques pour 1720 ? »

> Même logique que pour l'article : une donnée de base existe **par niveau de structure**. Les trois quarts des « ça ne marche pas » d'un débutant viennent d'une donnée non étendue au bon niveau.`,
      })
      .quiz({
        title: "Quiz : Business Partner fournisseur",
        level: "debutant",
        min: 10,
        objective: "Valider les rôles BP, le compte collectif et CVI.",
        questions: [
          {
            question: "Quel rôle BP est nécessaire pour créer une commande d'achat chez un fournisseur ?",
            options: ["000000 Partenaire général", "FLVN00 Fournisseur (comptabilité)", "FLVN01 Fournisseur (achats)", "FLCU01 Client"],
            answer: 2,
            explanation: "FLVN01 porte les données par organisation d'achats, indispensables à la commande. FLVN00 sert à la comptabilisation des factures. Le rôle général ne suffit pas, et FLCU01 concerne les clients.",
            concept: "Rôles BP fournisseur",
          },
          {
            question: "À quoi sert le compte collectif du fournisseur ?",
            options: ["À stocker les coordonnées bancaires", "À relier la comptabilité fournisseurs au grand livre", "À déterminer le prix d'achat", "À choisir la devise de commande"],
            answer: 1,
            explanation: "Chaque écriture sur le compte fournisseur est reportée automatiquement sur le compte collectif du grand livre. Les coordonnées bancaires sont dans les données générales, le prix vient de la fiche infos-achats, la devise des données achats.",
            concept: "Compte collectif",
          },
          {
            question: "Que fait l'intégration CVI ?",
            options: ["Elle calcule la TVA", "Elle synchronise le Business Partner avec les fiches client et fournisseur", "Elle transporte le paramétrage", "Elle contrôle les factures"],
            answer: 1,
            explanation: "Customer Vendor Integration crée et met à jour les tables fournisseur (LFA1...) et client (KNA1...) à partir du BP. Elle n'a aucun rôle dans la TVA, les transports ou le contrôle des factures.",
            concept: "CVI",
          },
          {
            question: "À quel niveau sont gérées les données d'achat du fournisseur (devise de commande, incoterms) ?",
            options: ["Mandant", "Société", "Organisation d'achats", "Division"],
            answer: 2,
            explanation: "Les données d'achat sont gérées par organisation d'achats (table LFM1). Les données comptables sont par société, les données générales au niveau mandant.",
            concept: "Niveaux des données fournisseur",
          },
        ],
      })
      .done(),

    // ───────────── Semaine 2 · Jour 3 ─────────────
    ...day("m3", 2, 3)
      .lesson({
        title: "Fiche infos-achats, répertoire des sources et quotas",
        level: "intermediaire",
        min: 25,
        objective: "Expliquer comment SAP trouve le fournisseur et le prix d'un article.",
        content: `## La fiche infos-achats

La **fiche infos-achats** (Purchasing Info Record, PIR) décrit la relation entre **un article et un fournisseur** : « chez ce fournisseur, cet article coûte tant, se livre en tant de jours ».

Elle contient :

- le **prix** et ses conditions (remises, frais), avec des dates de validité et des **barèmes** par quantité ;
- le **délai de livraison prévisionnel** ;
- la référence article chez le fournisseur ;
- les **tolérances** de sur-livraison et sous-livraison ;
- le **code TVA** proposé dans la commande ;
- le dernier document d'achat.

Transactions : **ME11** créer, **ME12** modifier, **ME13** afficher, **ME1M** liste par article. Tables **EINA** (général) et **EINE** (organisation d'achats).

Quatre catégories : **standard**, **sous-traitance**, **pipeline**, **consignation**.

## D'où vient le prix dans une commande ?

SAP cherche dans cet ordre :

1. un **contrat-cadre** auquel la commande fait référence ;
2. les **conditions de la fiche infos-achats** valides à la date ;
3. à défaut, le prix du **dernier document d'achat** de la fiche infos-achats.

Si rien n'existe, l'acheteur saisit le prix à la main. La fiche infos-achats peut être mise à jour automatiquement depuis la commande grâce à la case **Mise à jour infos**.

## Le répertoire des sources

Le **répertoire des sources** (Source List) dit, pour un article et une division, **quels fournisseurs sont autorisés** et sur quelle période.

- **ME01** gérer, **ME03** afficher.
- Une ligne peut être **fixe** (source préférée) ou **bloquée** (fournisseur interdit).
- La colonne **MRP** indique si le MRP peut affecter automatiquement cette source aux demandes d'achat.

On peut rendre le répertoire **obligatoire** : dans la vue Achats de l'article, ou pour toute une division (SPRO, Achats, Répertoire des sources). Dans ce cas, impossible de commander chez un fournisseur non listé.

## La gestion des quotas

Quand on veut **partager** les besoins entre plusieurs fournisseurs (60 % et 40 %), on utilise les **quotas** (**MEQ1**). Il faut activer l'utilisation des quotas dans la vue Achats de l'article.

## Ordre de détermination de la source

Lorsqu'une demande d'achat est créée, SAP cherche la source ainsi :

1. **Quota** valide.
2. **Répertoire des sources** (ligne fixe).
3. **Contrat-cadre** ou **fiche infos-achats** existants.

> Vocabulaire de consultant : « La détermination de la source est automatique grâce au répertoire des sources, et le prix est tiré de la fiche infos-achats. L'acheteur n'a plus qu'à valider. »`,
        keyPoints: [
          "Fiche infos-achats = relation article-fournisseur : prix, délai, tolérances (ME11).",
          "Prix de commande : contrat, puis conditions de la fiche infos-achats, puis dernier prix.",
          "Répertoire des sources (ME01) : fournisseurs autorisés, fixes ou bloqués.",
          "Quotas (MEQ1) : répartition entre plusieurs fournisseurs.",
          "Ordre de détermination de la source : quota, répertoire des sources, contrat ou fiche infos.",
        ],
      })
      .exercise({
        kind: "simulation",
        title: "Fiabiliser les prix d'achat d'un client",
        level: "intermediaire",
        min: 35,
        objective: "Proposer une organisation des données de base achats qui supprime la saisie manuelle des prix.",
        context: `## La situation

La directrice achats d'Atlas Distribution vous expose son problème :

> « Mes acheteurs saisissent les prix à la main dans chaque commande. Résultat : 15 % de nos factures sont bloquées pour écart de prix. Pour les câbles, on a deux fournisseurs et on veut donner 70 % au premier et 30 % au second. Pour les disjoncteurs, on a interdit un fournisseur après des défauts qualité, mais certains acheteurs lui commandent encore. »`,
        steps: [
          "Pour chacun des trois problèmes, nommez la donnée de base SAP qui le résout.",
          "Indiquez la transaction de gestion de chaque donnée.",
          "Précisez le réglage à faire dans la fiche article pour les câbles et pour les disjoncteurs.",
          "Proposez qui, dans l'organisation du client, doit maintenir ces données.",
          "Listez deux indicateurs pour mesurer le résultat après 3 mois.",
        ],
        deliverable: "Un tableau problème, solution SAP, transaction, responsable, et deux indicateurs de suivi.",
        solution: `## Proposition

| Problème | Solution SAP | Transaction | Réglage associé |
|---|---|---|---|
| Prix saisis à la main | Fiches infos-achats avec conditions datées et barèmes | ME11, ME12 | Case « Mise à jour infos » pour capitaliser le dernier prix |
| Répartition 70 / 30 sur les câbles | Gestion des quotas | MEQ1 | Vue Achats de l'article : utilisation des quotas activée |
| Fournisseur interdit sur les disjoncteurs | Répertoire des sources avec ligne bloquée | ME01 | Vue Achats : répertoire des sources obligatoire |

## Organisation

Les fiches infos-achats et les répertoires des sources sont maintenus par un **acheteur référent par famille**, pas par chaque acheteur. Les prix se mettent à jour après chaque négociation annuelle, avec des dates de validité.

## Indicateurs

- Taux de factures bloquées pour écart de prix (cible : de 15 % à moins de 5 %).
- Part des postes de commande créés avec un prix issu d'une fiche infos ou d'un contrat.

> Notez la démarche : le client décrit un symptôme en comptabilité (factures bloquées), la cause est dans les données de base achats. Un bon consultant remonte toujours à la cause.`,
        tips: ["Un blocage de facture pour écart de prix se traite rarement dans MIRO. Il se traite en amont, dans les données de base."],
      })
      .quiz({
        title: "Quiz : sources et prix d'achat",
        level: "intermediaire",
        min: 10,
        objective: "Valider la fiche infos-achats, le répertoire des sources et les quotas.",
        questions: [
          {
            question: "Que décrit une fiche infos-achats ?",
            options: ["Les données d'un article pour une division", "La relation entre un article et un fournisseur", "La liste des fournisseurs autorisés pour une division", "Le partage des volumes entre fournisseurs"],
            answer: 1,
            explanation: "La fiche infos-achats porte le prix, le délai et les tolérances d'un article chez un fournisseur. Les données par division sont dans la fiche article, les fournisseurs autorisés dans le répertoire des sources, le partage dans les quotas.",
            concept: "Fiche infos-achats",
          },
          {
            question: "Comment empêcher toute commande d'un article chez un fournisseur non autorisé ?",
            options: ["Supprimer le fournisseur", "Rendre le répertoire des sources obligatoire et bloquer la ligne du fournisseur", "Supprimer la fiche infos-achats", "Changer le groupe d'acheteurs"],
            answer: 1,
            explanation: "Avec un répertoire des sources obligatoire, seuls les fournisseurs listés et non bloqués sont utilisables. Supprimer le fournisseur l'interdirait pour tous les articles. Sans fiche infos, l'acheteur peut encore commander en saisissant le prix.",
            concept: "Répertoire des sources",
          },
          {
            question: "Dans quel ordre SAP détermine-t-il la source d'approvisionnement ?",
            options: ["Fiche infos, répertoire des sources, quota", "Quota, répertoire des sources, contrat ou fiche infos", "Répertoire des sources, quota, fiche infos", "Contrat, quota, répertoire des sources"],
            answer: 1,
            explanation: "Le système vérifie d'abord un quota, puis le répertoire des sources, puis les contrats et fiches infos existants. Les autres ordres sont incorrects.",
            concept: "Détermination de la source",
          },
          {
            question: "Quelle transaction sert à répartir les besoins entre deux fournisseurs selon un pourcentage ?",
            options: ["ME01", "ME11", "MEQ1", "ME51N"],
            answer: 2,
            explanation: "MEQ1 gère les quotas. ME01 gère le répertoire des sources, ME11 crée une fiche infos-achats, ME51N crée une demande d'achat.",
            concept: "Gestion des quotas",
          },
        ],
      })
      .done(),
  ],
  useCases: [
    {
      id: "m3-uc1",
      moduleId: "m3",
      title: "Reprise de données : 40 000 articles à charger",
      client: "Grossiste en quincaillerie, migration d'un ancien ERP vers S/4HANA",
      situation: "Le client fournit un fichier d'articles sans unité de base fiable, avec des doublons et sans classe de valorisation.",
      challenge: "Charger des données propres à temps pour le démarrage, sans décider à la place du métier.",
      approach: [
        "Fournir au client un modèle de fichier par vue, avec les champs obligatoires et les valeurs autorisées.",
        "Organiser des ateliers de nettoyage : dédoublonnage, choix de l'unité de base, affectation du type d'article.",
        "Définir avec la finance la règle type d'article vers classe de valorisation.",
        "Charger en plusieurs essais avec le Migration Cockpit (LTMC, app Migrer vos données) et faire valider chaque essai par les utilisateurs clés.",
      ],
      outcome: "Trois chargements à blanc, puis un chargement réel avec moins de 1 % de rejets.",
      lesson: "La qualité des données de base appartient au client. Le consultant fournit le cadre, les règles et l'outil, et il fait valider.",
    },
  ],
  glossary: [
    { term: "Fiche article (Material Master)", definition: "Donnée de base décrivant un article, organisée en vues par service et par niveau de structure.", moduleId: "m3" },
    { term: "Type d'article", definition: "Clé (ROH, HALB, FERT, HAWA...) qui pilote les vues, la numérotation et la valorisation d'un article.", moduleId: "m3" },
    { term: "Groupe de marchandises", definition: "Regroupement d'articles de même nature, utilisé pour les achats et les statistiques.", moduleId: "m3" },
    { term: "Classe de valorisation", definition: "Clé de la vue Comptabilité qui relie un article aux comptes de stock du grand livre.", moduleId: "m3" },
    { term: "Business Partner (BP)", definition: "Objet unique S/4HANA représentant un fournisseur, un client ou tout autre partenaire, via des rôles.", moduleId: "m3" },
    { term: "CVI (Customer Vendor Integration)", definition: "Synchronisation entre le Business Partner et les fiches client et fournisseur.", moduleId: "m3" },
    { term: "Compte collectif", definition: "Compte du grand livre qui cumule les écritures des comptes fournisseurs ou clients.", moduleId: "m3" },
    { term: "Fiche infos-achats (PIR)", definition: "Donnée de base décrivant le prix et les conditions d'un article chez un fournisseur.", moduleId: "m3" },
    { term: "Répertoire des sources (Source List)", definition: "Liste des fournisseurs autorisés ou bloqués pour un article dans une division.", moduleId: "m3" },
    { term: "Quota", definition: "Répartition en pourcentage des besoins d'un article entre plusieurs sources.", moduleId: "m3" },
  ],
  faq: [
    { q: "Quelle différence entre prix standard (S) et prix moyen pondéré (V) ?", a: "Avec S, le stock est toujours valorisé au prix fixé ; tout écart à l'achat part en compte d'écart de prix. Avec V, le prix du stock est recalculé à chaque entrée selon le prix réel. On utilise V pour les articles achetés, S pour les articles fabriqués.", moduleId: "m3" },
    { q: "Peut-on changer le type d'un article après sa création ?", a: "Oui avec MMAM, mais avec des restrictions fortes : pas de stock, pas de commandes ouvertes, et des types compatibles. En pratique, on évite : mieux vaut créer le bon type dès le départ.", moduleId: "m3" },
    { q: "Les transactions XK01 et MK01 existent-elles encore dans S/4HANA ?", a: "Elles redirigent vers la transaction BP. La création de fournisseurs et de clients passe obligatoirement par le Business Partner.", moduleId: "m3" },
  ],
};
