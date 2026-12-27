export interface FinalPhase {
  id: string;
  title: string;
  duration: string;
  objective: string;
  /** markdown */
  brief: string;
  tasks: { id: string; text: string }[];
  deliverables: string[];
  /** questions de réflexion */
  questions: string[];
  /** corrigé (markdown) */
  solution: string;
}

export const FINAL_CASE = {
  title: "Cas final — Zellij Distribution : mettre en place MM et SD dans S/4HANA",
  subtitle: "De l'atelier de structure au démarrage : concevoir le Procure-to-Pay et l'Order-to-Cash d'un distributeur",
  intro: `## Le client

**Zellij Distribution** est un groupe de négoce en carrelage, sanitaire et robinetterie. Chiffre d'affaires : 900 millions de MAD. 650 salariés.

- **Zellij Distribution Maroc SA** (Casablanca) : un **entrepôt central** à Casablanca (18 000 références, 2 bâtiments : carrelage lourd et sanitaire), une **agence avec dépôt** à Marrakech et une autre à Tanger.
- **Zellij Europe SARL** (Lyon) : une petite filiale qui vend en France, avec un dépôt à Lyon, approvisionné par Casablanca.

## Son activité

- **Achats** : 300 fournisseurs. Le carrelage vient d'Espagne et d'Italie par conteneurs (délai 5 semaines). La robinetterie vient de fabricants marocains (délai 1 semaine). Les achats de marchandises sont négociés par une **direction achats centrale** à Casablanca. Chaque site achète localement ses fournitures et services.
- **Ventes** : trois types de clients. Les **professionnels** (carreleurs, plombiers, promoteurs) avec des tarifs négociés ; les **revendeurs** (magasins de bricolage) avec un tarif revendeur ; les **particuliers** au comptoir, au prix public. L'export vers la France passe par la filiale.
- **Cas particuliers** : les baignoires balnéo haut de gamme ne sont **jamais stockées** : le fabricant livre directement le chantier du client. Certains carreaux sont **découpés** par un prestataire extérieur à partir de dalles fournies par Zellij.

## Ses problèmes actuels

- Prix d'achat saisis à la main, 20 % de factures fournisseurs en litige.
- Stock faux : écarts de 6 % à l'inventaire annuel, qui ferme l'entrepôt quatre jours.
- Les agences manquent de stock alors que Casablanca en a.
- Les vendeurs promettent des délais sans visibilité et accordent des remises sans contrôle.
- Impayés en hausse chez les professionnels.

## Votre rôle

Vous êtes **consultant MM et SD** sur le projet S/4HANA de Zellij Distribution. Vous devez produire les livrables ci-dessous phase par phase, les cocher au fur et à mesure, puis comparer avec le corrigé. Rédigez vos réponses dans la zone « Mon travail » de chaque phase : elle est enregistrée dans votre navigateur et reprise dans la synthèse.

> Conseil : traitez une phase par session de 30 à 45 minutes. Le cas est prévu pour les jours 3 et 4 de la semaine 8, mais vous pouvez commencer la phase 1 dès la fin de la semaine 1.`,
  phases: [
    {
      id: "p1",
      title: "Phase 1 — Structure organisationnelle",
      duration: "40 min",
      objective: "Définir la structure de l'entreprise pour les achats, les stocks et les ventes, en visant la simplicité.",
      brief: `L'atelier structure a lieu demain. Le directeur général demande « une structure simple, qu'on comprenne ». Le directeur commercial voudrait « une organisation commerciale par agence et un canal par type de client ». Le directeur logistique demande si les deux bâtiments de Casablanca doivent être deux divisions.

Faits utiles :
- les prix de vente sont les mêmes dans les trois sites marocains ;
- les prix et conditions diffèrent réellement entre professionnels, revendeurs et particuliers ;
- les deux bâtiments de Casablanca ont le même coût de revient et sont planifiés ensemble ;
- chaque agence gère et planifie son propre stock.`,
      tasks: [
        { id: "p1-t1", text: "Lister les sociétés, les divisions et les magasins, avec leurs rattachements." },
        { id: "p1-t2", text: "Définir les organisations d'achats et leur affectation, pour les achats centraux et locaux." },
        { id: "p1-t3", text: "Définir les organisations commerciales, canaux, secteurs d'activité et domaines commerciaux." },
        { id: "p1-t4", text: "Définir les postes d'expédition." },
        { id: "p1-t5", text: "Répondre au directeur commercial et au directeur logistique en justifiant vos choix." },
      ],
      deliverables: ["Schéma de structure en arbre", "Tableau des objets avec code, désignation, rattachement", "Argumentaire de 10 lignes"],
      questions: [
        "Quel critère décide entre une division et un magasin ?",
        "Combien de domaines commerciaux la demande initiale du directeur commercial aurait-elle créés ?",
      ],
      solution: `## Structure proposée

| Objet | Code | Désignation | Rattachement |
|---|---|---|---|
| Société | MA01 | Zellij Distribution Maroc | Mandant |
| Société | FR01 | Zellij Europe | Mandant |
| Division | CAS1 | Entrepôt central Casablanca | MA01 |
| Division | MRK1 | Agence Marrakech | MA01 |
| Division | TNG1 | Agence Tanger | MA01 |
| Division | LYO1 | Dépôt Lyon | FR01 |
| Magasins | CARR, SANI | Bâtiment carrelage, bâtiment sanitaire | CAS1 |
| Magasins | 0001 | Dépôt | MRK1, TNG1, LYO1 |
| Organisation d'achats | ZG00 | Achats groupe (marchandises) | Aucune société ; affectée aux 4 divisions ; organisation de référence |
| Organisation d'achats | MA10 | Achats locaux Maroc | MA01 ; divisions CAS1, MRK1, TNG1 |
| Organisation d'achats | FR10 | Achats locaux France | FR01 ; division LYO1 |
| Organisation commerciale | MA10 | Ventes Maroc | MA01 |
| Organisation commerciale | FR10 | Ventes France | FR01 |
| Canaux | 10, 20, 30 | Professionnels, Revendeurs, Comptoir | Les trois pour MA10 ; 10 et 20 pour FR10 |
| Secteur d'activité | 00 | Commun | |
| Postes d'expédition | CAS1, MRK1, TNG1, LYO1 | Un par site | Chaque division |

Domaines commerciaux : MA10/10/00, MA10/20/00, MA10/30/00, FR10/10/00, FR10/20/00, soit **5**.

## Réponse au directeur commercial

Une organisation commerciale par agence, quatre canaux et un secteur par gamme donneraient plusieurs dizaines de domaines commerciaux : chaque client et chaque prix seraient à maintenir autant de fois. Or les prix sont **identiques** dans les trois sites marocains : une seule organisation commerciale suffit. Les statistiques par agence s'obtiennent avec l'**agence commerciale** (Sales Office) et la division de livraison ; les statistiques par gamme avec la **hiérarchie de produits**. Les canaux, eux, sont justifiés, car les prix diffèrent réellement par type de client.

## Réponse au directeur logistique

Les deux bâtiments ont le même coût de revient et sont planifiés ensemble : ce sont deux **magasins** d'une même division. Il faudrait deux divisions seulement si l'on voulait une valorisation ou un MRP séparés. Les agences, qui planifient leur propre stock, sont bien des divisions.

## Achats

L'organisation ZG00, non affectée à une société, peut acheter pour les quatre divisions des deux sociétés et porter les contrats-cadres de marchandises. Les organisations locales traitent fournitures et services et peuvent utiliser les conditions de ZG00.`,
    },
    {
      id: "p2",
      title: "Phase 2 — Données de base",
      duration: "40 min",
      objective: "Définir les règles de création des articles, des partenaires, des sources et des prix d'achat.",
      brief: `18 000 références sont à reprendre. Le client demande des règles claires pour que les données soient créées « une seule fois et correctement ».

À couvrir : carrelage (vendu au mètre carré, acheté à la palette), robinetterie, baignoires balnéo non stockées, dalles à découper et carreaux découpés, fournitures de bureau, prestations de transport.

Côté partenaires : 300 fournisseurs, 4 000 clients professionnels et revendeurs, et des particuliers de passage au comptoir. Deux fournisseurs espagnols se partagent le carrelage d'entrée de gamme : 60 % et 40 %.`,
      tasks: [
        { id: "p2-t1", text: "Affecter un type d'article à chaque famille et indiquer les vues à créer." },
        { id: "p2-t2", text: "Choisir le code prix (S ou V) et la logique des classes de valorisation." },
        { id: "p2-t3", text: "Traiter les unités du carrelage : unité de base, de vente, de commande." },
        { id: "p2-t4", text: "Définir les rôles BP et groupements pour fournisseurs et clients, y compris les particuliers." },
        { id: "p2-t5", text: "Définir les données de source et de prix d'achat qui suppriment la saisie manuelle." },
        { id: "p2-t6", text: "Indiquer le réglage qui fera livrer les baignoires balnéo directement par le fabricant." },
      ],
      deliverables: ["Tableau famille, type d'article, vues, valorisation", "Règles de création des partenaires", "Schéma de détermination de la source et du prix d'achat"],
      questions: [
        "Que se passe-t-il à la réception si la vue Comptabilité d'un article manque ?",
        "Pourquoi ne crée-t-on pas un Business Partner pour chaque particulier ?",
      ],
      solution: `## Articles

| Famille | Type d'article | Vues | Valorisation |
|---|---|---|---|
| Carrelage, robinetterie, sanitaire | HAWA | Base, Achats, MRP, Stockage, Comptabilité, Ventes 1 et 2, Ventes générales | Prix moyen pondéré V ; classe « marchandises » |
| Baignoires balnéo | HAWA | Comme ci-dessus ; groupe de types de poste **BANS** | V ; pas de stock |
| Dalles à découper | ROH (ou HAWA si aussi vendues) | Base, Achats, MRP, Stockage, Comptabilité | V ; classe « matières » |
| Carreaux découpés | HALB ou HAWA avec approvisionnement en sous-traitance | Base, Achats, MRP, Comptabilité, Ventes | Coût = dalle + prestation |
| Fournitures de bureau | Pas de fiche article : poste texte avec groupe de marchandises et centre de coûts | | Charge directe |
| Transport | DIEN ou poste de service | Base, Achats | Charge |

Les classes de valorisation suivent le type d'article : la finance fournit les comptes, le lien se fait dans OBYC.

## Unités du carrelage

Unité de base : **m²** (le stock et la valorisation). Unité de commande : **palette**, unité de vente : **m²** ou **carton**, avec les facteurs de conversion dans Données de base (onglet Unités de mesure) : 1 carton = 1,44 m², 1 palette = 60 cartons. Attention : les facteurs varient selon l'article, ils doivent venir du fournisseur.

## Partenaires

- **Fournisseurs** : BP avec FLVN00 par société et FLVN01 par organisation d'achats (ZG00 pour les marchandises). Contrôle de facture basé sur l'entrée de marchandises activé. Groupements : nationaux, étrangers.
- **Clients professionnels et revendeurs** : BP avec FLCU00 et FLCU01 sur le canal concerné ; schéma client, liste de prix, condition d'expédition, groupe d'imputation ; rôle crédit UKM000.
- **Particuliers au comptoir** : un **client de passage** (compte divers, CPD) par site : un seul BP, l'adresse est saisie dans la commande. On évite 50 000 fiches sans valeur.
- **Divisions comme clients** : un BP par division réceptrice pour les transferts avec livraison.

## Sources et prix d'achat

1. **Contrats-cadres** de l'organisation ZG00 pour les gammes à volume (carrelage), centralisés sans division.
2. **Fiches infos-achats** pour les autres articles : prix datés, barèmes, délai prévisionnel.
3. **Répertoire des sources** avec indicateur MRP, obligatoire pour les marchandises.
4. **Quotas** 60 / 40 pour le carrelage d'entrée de gamme (utilisation des quotas activée dans la fiche article).

Résultat : le MRP crée des demandes avec source, la commande reprend le prix sans saisie.

## Baignoires balnéo

Groupe de types de poste **BANS** dans la vue Ventes 2 : la commande détermine le type de poste TAS (vente par tiers), qui crée la demande d'achat avec livraison directe au client.

## Réponses aux questions

Sans vue Comptabilité, MIGO refuse la réception : l'article n'a ni classe de valorisation ni prix pour ce périmètre. Les particuliers ne sont pas suivis individuellement (pas de crédit, pas de prix négocié) : un client de passage suffit.`,
    },
    {
      id: "p3",
      title: "Phase 3 — Procure-to-Pay",
      duration: "45 min",
      objective: "Concevoir le processus d'achat cible, ses contrôles et son paramétrage.",
      brief: `Règles exprimées par le client :

- Toute commande de marchandises supérieure à 200 000 MAD doit être approuvée par le directeur achats ; au-delà de 1 000 000 MAD, aussi par le directeur général. Les commandes de fournitures : approbation du responsable de site au-delà de 10 000 MAD.
- Les conteneurs de carrelage arrivent avec des casses : la marchandise doit être contrôlée avant d'être vendable.
- La finance accepte un écart de prix de 1 % plafonné à 100 MAD par poste de facture.
- L'inventaire ne doit plus fermer l'entrepôt.
- Les carreaux découpés sont produits par un prestataire à partir de nos dalles.`,
      tasks: [
        { id: "p3-t1", text: "Décrire le P2P cible des marchandises en tableau : étape, document, transaction, écriture." },
        { id: "p3-t2", text: "Définir les types de documents d'achat nécessaires." },
        { id: "p3-t3", text: "Concevoir la stratégie de libération : caractéristiques, codes, stratégies." },
        { id: "p3-t4", text: "Traiter la réception des conteneurs avec casse." },
        { id: "p3-t5", text: "Paramétrer les tolérances de facture et l'organisation du traitement des blocages." },
        { id: "p3-t6", text: "Décrire le flux de découpe par le prestataire." },
        { id: "p3-t7", text: "Proposer la méthode d'inventaire." },
      ],
      deliverables: ["Tableau du P2P cible", "Conception de la stratégie de libération", "Fiches de traitement : casse, découpe, inventaire"],
      questions: [
        "Quelles clés OBYC interviennent à la réception et à la mise au rebut ?",
        "Que faut-il prévoir au plan de bascule pour la stratégie de libération ?",
      ],
      solution: `## P2P cible (marchandises)

| Étape | Document | Transaction | Écriture |
|---|---|---|---|
| Besoin | Demande d'achat avec source | MRP (MD01N) | Aucune |
| Commande | Commande ZNB ou appel sur contrat | ME59N automatique, ME21N | Aucune |
| Approbation | Libération | ME29N ou workflow | Aucune |
| Réception | Document article 101 | MIGO | Stock (BSX) à GR/IR (WRX) |
| Facture | Facture | MIRO | GR/IR à fournisseur |
| Paiement | | F110 | Fournisseur à banque |

## Types de documents

- **ZNB** marchandises (copie de NB), numérotation propre.
- **ZFG** fournitures et services, demandeur obligatoire, types de poste standard et service.
- **UB** transferts entre divisions marocaines ; **NB** pour l'inter-sociétés vers Lyon.
- Contrats **MK** et **WK**.

## Stratégie de libération

Caractéristiques (classe 032, structure CEKKO) : valeur nette (GNETW), type de document (BSART), organisation d'achats (EKORG).

| Stratégie | Condition | Codes |
|---|---|---|
| M1 | ZNB, de 200 000 à 1 000 000 | DA (directeur achats) |
| M2 | ZNB, plus de 1 000 000 | DA puis DG |
| F1 | ZFG, plus de 10 000 | RS (responsable de site) |

Pour F1, l'approbateur dépend du site : soit un code par site avec la division en caractéristique, soit, plus simple à maintenir, le **workflow flexible** S/4HANA avec détermination de l'approbateur. À recommander en projet neuf.

Plan de bascule : caractéristiques, classe et **classification** à recréer dans chaque système.

## Conteneurs avec casse

- Vue Achats ou réglage dans la commande : réception en **stock de contrôle qualité**.
- Après contrôle : **321** vers le stock libre pour la quantité saine ; pour la casse, **retour fournisseur 122** si le fournisseur reprend ou crédite, sinon **mise au rebut 551** (clé GBB, modificateur VNG) et demande d'avoir.
- Tolérance de sous-livraison dans la fiche infos-achats pour solder les petits écarts.

## Factures

OMR6, société MA01 : **PP** limite supérieure 1 % et 100 MAD ; **BD** quelques dirhams pour les arrondis ; **DQ** selon la décision de la finance. Job quotidien **MRBR** en libération automatique. Les écarts de prix restants sont traités par l'acheteur responsable. **MR11** à chaque clôture.

La baisse des litiges vient d'abord de la phase 2 : des prix d'achat justes dans les commandes.

## Découpe par le prestataire : sous-traitance

1. Commande avec type de poste **L** pour le carreau découpé ; composant : la dalle (nomenclature).
2. Envoi des dalles : **541**, stock chez le sous-traitant (O).
3. Réception des carreaux : **101**, consommation automatique des dalles **543**.
4. Facture de la prestation dans MIRO.

## Inventaire

**Inventaire tournant** : indicateur ABC dans la fiche article (MIBC), documents quotidiens (MICN), comptage, écarts (MI07 : 701, 702). Les références A, chères ou à forte rotation, sont comptées plusieurs fois par an. L'entrepôt ne ferme plus.`,
    },
    {
      id: "p4",
      title: "Phase 4 — Order-to-Cash",
      duration: "45 min",
      objective: "Concevoir le processus de vente cible : documents, tarification, expédition, facturation, crédit.",
      brief: `Règles exprimées par le client :

- **Prix** : un prix public par article. Les revendeurs ont un tarif revendeur. Les professionnels ont le prix public moins une remise par client (0 à 15 %) ; certains ont des prix nets négociés sur quelques articles. Promotions mensuelles par gamme, non cumulables avec la remise client : la plus favorable s'applique. Remise manuelle du vendeur limitée à 3 %.
- **Comptoir** : le particulier paie et emporte la marchandise immédiatement.
- **Livraison** : depuis le site le plus proche du client. Les professionnels acceptent les livraisons partielles ; les revendeurs exigent une livraison complète.
- **Crédit** : aucun professionnel ne doit être livré s'il dépasse sa limite ou s'il a une facture échue depuis plus de 30 jours.
- **Avoirs** : tout avoir doit être validé par le responsable d'agence.`,
      tasks: [
        { id: "p4-t1", text: "Décrire l'O2C cible en tableau : étape, document, transaction, écriture." },
        { id: "p4-t2", text: "Définir les types de documents de vente, y compris pour le comptoir et les réclamations." },
        { id: "p4-t3", text: "Concevoir la tarification : types de condition, séquences d'accès, ordre dans le schéma." },
        { id: "p4-t4", text: "Expliquer comment le bon site d'expédition est choisi et comment les règles de livraison partielle sont portées." },
        { id: "p4-t5", text: "Décrire le contrôle de crédit et la séparation des rôles." },
        { id: "p4-t6", text: "Décrire la détermination des comptes de produits et les données qui l'alimentent." },
      ],
      deliverables: ["Tableau de l'O2C cible", "Conception de la tarification", "Règles d'expédition, de crédit et d'avoirs"],
      questions: [
        "Pourquoi un prix net négocié peut-il coûter plus cher au client qu'un barème public ?",
        "Quelle est la différence entre une vente au comptoir et une commande standard dans le flux de documents ?",
      ],
      solution: `## O2C cible

| Étape | Document | Transaction | Écriture |
|---|---|---|---|
| Offre (facultative) | QT | VA21 | Aucune |
| Commande | ZOR | VA01 | Aucune |
| Livraison | LF | VL10A, VL01N | Aucune |
| Sortie de marchandises | 601 | VL02N | Coût des ventes (GBB VAX) à stock |
| Facture | F2 | VF04, VF01 | Client à produits et TVA |
| Encaissement | | FI | Banque à client |

## Types de documents

| Besoin | Type |
|---|---|
| Commande professionnels et revendeurs | **ZOR**, copie de OR |
| Comptoir | **Vente au comptant** (copie de CS) : la livraison est créée automatiquement à la sauvegarde, facture immédiate, client de passage |
| Retour | **RE**, avec livraison LR et avoir |
| Erreur de prix | **CR** puis avoir G2 |
| Baignoires balnéo | ZOR avec poste **TAS** |

Tous les types de réclamation sont créés avec un **blocage de facturation** : le responsable d'agence le lève. C'est la validation des avoirs.

## Tarification

| Élément | Type de condition | Accès |
|---|---|---|
| Prix | PR00 | 1) client et article (prix net négocié) ; 2) liste de prix et article (tarif revendeur) ; 3) article (prix public) ; exclusifs |
| Remise client | K007 | Client |
| Promotion | ZPRO, en % | Gamme (groupe de prix article ou hiérarchie de produits), dates de validité |
| Remise vendeur | RA00, manuelle | Limite de −3 % |
| TVA | MWST | Pays, classifications fiscales |
| Coût | VPRS, statistique | |

Schéma **ZVAA01**, copie du standard : prix, brut, K007 et ZPRO calculées sur le brut et placées dans un **groupe d'exclusion** (la plus favorable), RA00, net, TVA, coût et marge. Détermination : domaine commercial + schéma de document de ZOR + schéma client.

Les revendeurs ont une **liste de prix** dans leur fiche ; ils n'ont pas de K007.

Point de vigilance : l'accès « client et article » étant exclusif, un prix net négocié masque le barème public. Si le public a un barème quantitatif plus avantageux, le client « négocié » peut payer plus cher. À expliquer au service tarification.

## Expédition

- **Site d'expédition** : la division de livraison vient de la fiche du client (onglet Expédition) : chaque client est rattaché au site le plus proche. Le vendeur peut la changer dans le poste. Le poste d'expédition se déduit de la condition d'expédition, du groupe de chargement et de la division.
- **Livraison partielle** : dans la fiche client. Professionnels : livraisons partielles autorisées. Revendeurs : livraison complète exigée.
- **Promesse de date** : contrôle de disponibilité avec une règle qui inclut les commandes d'achat mais pas les demandes non fermes ; délais de transit par itinéraire.

## Crédit

SAP Credit Management : limite et classe de risque dans le BP (UKM000). Contrôle automatique (OVA8) à la commande et à la livraison : limite dynamique dépassée, ou **poste ouvert le plus ancien** de plus de 30 jours. Document bloqué : libération uniquement par le **crédit manager**. Les vendeurs voient l'encours mais ne débloquent pas. Le comptoir, payé comptant, est hors contrôle.

## Comptes de produits

VKOA : plan comptable, organisation commerciale, **groupe d'imputation client** (national, export, sociétés du groupe), **groupe d'imputation article** (marchandises, services), clé de compte (ERL, ERS, MWS). Les deux groupes d'imputation sont rendus obligatoires à la création des données de base, pour éviter les factures bloquées dans VFX3.

## Vente au comptoir

La livraison et la sortie de marchandises sont immédiates, et la facture est créée à partir de la commande : le flux de documents montre les mêmes étapes, mais enchaînées en une seule saisie.`,
    },
    {
      id: "p5",
      title: "Phase 5 — Intégration et flux entre sites",
      duration: "40 min",
      objective: "Concevoir les flux qui traversent MM, SD et FI : réapprovisionnement des agences, filiale française, vente par tiers.",
      brief: `Trois flux à concevoir :

1. **Réapprovisionnement des agences** de Marrakech et Tanger depuis Casablanca, chaque semaine, avec préparation au quai de Casablanca.
2. **Approvisionnement de la filiale de Lyon** par Casablanca : deux sociétés différentes.
3. **Baignoires balnéo** : livraison directe du fabricant au chantier.

La direction financière demande aussi : « Montrez-moi à quels moments la logistique crée des écritures, et qui décide des comptes. »`,
      tasks: [
        { id: "p5-t1", text: "Décrire le flux de réapprovisionnement des agences : documents, transactions, mouvements." },
        { id: "p5-t2", text: "Décrire le flux vers la filiale de Lyon et ce qui le distingue du précédent." },
        { id: "p5-t3", text: "Décrire le flux de vente par tiers et le moment de la facturation client." },
        { id: "p5-t4", text: "Lister les paramétrages et données de base nécessaires aux transferts avec livraison." },
        { id: "p5-t5", text: "Produire pour la finance le tableau des événements logistiques, écritures et déterminations." },
      ],
      deliverables: ["Trois schémas de flux en deux colonnes SD et MM", "Tableau des écritures pour la finance"],
      questions: [
        "Comment le MRP de Marrakech sait-il qu'il doit s'approvisionner à Casablanca ?",
        "Pourquoi le transfert vers Lyon génère-t-il des factures et pas celui vers Marrakech ?",
      ],
      solution: `## 1. Réapprovisionnement des agences

| Étape | Transaction | Détail |
|---|---|---|
| Besoin | MRP de l'agence | Demande de transfert, grâce à la **clé d'approvisionnement spécial** de la vue MRP 2 (approvisionnement depuis CAS1) |
| Commande de transfert | ME21N ou ME59N | Type **UB**, poste U, division fournisseur CAS1 |
| Livraison | VL10B | Type **NL**, poste d'expédition CAS1 |
| Prélèvement et sortie | VL02N | Mouvement **641** : stock en transit de l'agence |
| Réception à l'agence | MIGO | **101** |

Même société : pas de facture. Une écriture seulement si les prix moyens diffèrent entre divisions.

## 2. Filiale de Lyon : inter-sociétés

| Étape | Détail |
|---|---|
| Commande d'achat de LYO1 | Type **NB**, fournisseur = la division de Casablanca représentée par un BP fournisseur |
| Livraison à Casablanca | Type **NLCC** |
| Sortie de marchandises | Mouvement **643** : le stock quitte MA01 (coût des ventes à stock) |
| Facture inter-sociétés | Type **IV**, émise par MA01 : créance sur FR01, produit inter-sociétés |
| Réception à Lyon | MIGO **101** : stock à GR/IR dans FR01 |
| Facture fournisseur dans FR01 | MIRO : GR/IR à dette envers MA01 |

Différence : deux entités juridiques, donc **changement de propriété**, **prix de cession**, factures, et formalités d'export. Le prix de cession est une condition de prix ; les groupes d'imputation « sociétés du groupe » orientent vers des comptes inter-sociétés, que la finance élimine en consolidation.

## 3. Vente par tiers des baignoires balnéo

| Étape | Module | Détail |
|---|---|---|
| Commande client, poste TAS | SD | Type d'échéance CS |
| Demande d'achat automatique | MM | Poste S, adresse du chantier |
| Commande d'achat au fabricant | MM | |
| Livraison directe ; EM statistique facultative | MM | Aucun mouvement de stock |
| Facture fournisseur | MM | MIRO |
| Facture client | SD | Selon la commande ; en standard pour la quantité de la facture fournisseur |

Si Zellij veut facturer dès la livraison sur chantier, on règle la pertinence pour la facturation sur la quantité commandée et on s'appuie sur la preuve de livraison.

## Paramétrage des transferts avec livraison

- BP client pour chaque division réceptrice, affecté à la division.
- Domaine commercial affecté à la division émettrice ; vues Ventes des articles pour ce domaine.
- Type de livraison NL (et NLCC) et règle de contrôle affectés aux types UB et NB pour la division émettrice.
- Autorisation des types de commande entre divisions.
- Détermination du poste d'expédition et de l'itinéraire.
- Clé d'approvisionnement spécial dans les articles des agences.

## Tableau pour la finance

| Événement | Écriture | Détermination | Décideur des comptes |
|---|---|---|---|
| Entrée de marchandises | Stock à GR/IR | OBYC : BSX, WRX | Finance |
| Facture fournisseur | GR/IR à fournisseur | Compte collectif | Finance |
| Écart de prix (prix standard) | Écart | OBYC : PRD | Finance |
| Mise au rebut, écart d'inventaire | Charge à stock | OBYC : GBB VNG, INV | Finance |
| Sortie de marchandises client | Coût des ventes à stock | OBYC : GBB VAX | Finance |
| Facture client | Client à produits et TVA | VKOA | Finance |
| Avoir client | Produits à client | VKOA | Finance |

Message à la direction financière : la logistique **déclenche** les écritures, la finance **décide** des comptes, et le consultant les saisit dans OBYC et VKOA puis les fait valider par des tests d'intégration.`,
    },
    {
      id: "p6",
      title: "Phase 6 — Tests, reprise de données, bascule et soutenance",
      duration: "45 min",
      objective: "Préparer le démarrage et présenter la solution en dix minutes.",
      brief: `Le démarrage est prévu un 1er janvier, pour les deux sociétés en même temps. Le comité de pilotage attend une présentation de dix minutes : la solution, les écarts au standard, les risques et le plan de démarrage.

Deux demandes du client ne sont pas couvertes par le standard :
- afficher sur le bon de livraison le nombre de cartons et de palettes calculé ;
- bloquer une commande dont la marge est inférieure à 10 %, avec validation par le directeur commercial.`,
      tasks: [
        { id: "p6-t1", text: "Construire le plan de tests : niveaux, responsables, scénarios de bout en bout." },
        { id: "p6-t2", text: "Établir la séquence de reprise des données, avec l'outil et le responsable." },
        { id: "p6-t3", text: "Rédiger la liste de bascule, y compris les objets non transportés." },
        { id: "p6-t4", text: "Qualifier les deux écarts : solution, type d'objet, effort." },
        { id: "p6-t5", text: "Préparer la soutenance : huit diapositives, trois messages chacune." },
        { id: "p6-t6", text: "Lister cinq risques avec leur parade." },
      ],
      deliverables: ["Plan de tests", "Séquence de reprise", "Liste de bascule", "Plan de soutenance"],
      questions: [
        "Dans quel ordre faut-il charger les données et pourquoi ?",
        "Que surveillez-vous chaque matin pendant la période de support renforcé ?",
      ],
      solution: `## Plan de tests

| Niveau | Qui | Contenu |
|---|---|---|
| Unitaire | Consultants | Chaque paramétrage : types de documents, libération, conditions, déterminations |
| Intégration | Consultants MM, SD, FI | 12 scénarios de bout en bout |
| Recette utilisateur | Utilisateurs clés | Scénarios métier avec leurs propres données |
| Reprise à blanc | Équipe données | Trois chargements d'essai |

Scénarios d'intégration : P2P marchandises avec libération et écart de prix ; P2P fournitures sur centre de coûts ; conteneur avec casse ; sous-traitance de découpe ; inventaire ; O2C professionnel avec remise et livraison partielle ; O2C revendeur ; comptoir ; retour et avoir ; blocage crédit ; transfert vers une agence ; inter-sociétés vers Lyon ; vente par tiers.

## Reprise de données

| Ordre | Objet | Remarque |
|---|---|---|
| 1 | Structure et paramétrage | Par transport |
| 2 | Articles | Toutes les vues, unités de conversion |
| 3 | Business Partners | Fournisseurs, clients, rôles, crédit |
| 4 | Fiches infos-achats, répertoires des sources, contrats | Dépendent des articles et fournisseurs |
| 5 | Conditions de vente | Dépendent des articles et clients |
| 6 | Commandes d'achat et de vente ouvertes | Seulement les reliquats |
| 7 | Stocks initiaux | Mouvement 561, après inventaire de fin d'année |
| 8 | Postes ouverts clients et fournisseurs | Avec la finance |

Outil : Migration Cockpit. Les données sont fournies et validées par le client. On charge dans cet ordre parce que chaque objet référence les précédents.

## Liste de bascule (extrait)

- Gel de l'ancien système ; dernier inventaire.
- Import des transports dans l'ordre validé.
- **Objets non transportés** : tranches de numéros ; classification de la libération ; fiches de condition ; ouverture des périodes (MMPV, OB52) ; jobs planifiés (MRBR, facturation, MRP).
- Chargements, puis contrôles : nombre d'objets, valeur du stock rapprochée avec la finance.
- **Test de fumée** : créer un document de chaque type avant l'ouverture.
- Ouverture aux utilisateurs ; cellule de support.

## Les deux écarts

| Écart | Solution | Type | Effort |
|---|---|---|---|
| Cartons et palettes sur le bon de livraison | Calcul à partir des unités de conversion de l'article, affiché sur le formulaire | Formulaire (F) | Faible |
| Blocage sous 10 % de marge | Contrôle à la sauvegarde de la commande, pose d'un blocage de livraison dédié, levée réservée au directeur commercial | Extension (E) | Moyen |

Tout le reste est du standard paramétré.

## Soutenance

1. Le besoin : fiabiliser les prix, le stock et les délais. 2. La structure : deux sociétés, quatre divisions, cinq domaines commerciaux. 3. Les achats : sources et prix automatiques, approbation, tolérances. 4. Les ventes : tarification en quatre niveaux, promesse de date, crédit. 5. Les flux entre sites : réapprovisionnement, filiale, tiers. 6. Les écarts : deux, tous deux limités. 7. Le démarrage : tests, trois reprises à blanc, bascule. 8. Les décisions attendues : tolérances, limites de crédit, responsables de données.

## Risques

| Risque | Parade |
|---|---|
| Qualité des données articles (unités, prix) | Ateliers de nettoyage, trois reprises à blanc, validation par les utilisateurs clés |
| Stock initial faux | Inventaire complet avant bascule, rapprochement avec la finance |
| Utilisateurs non prêts | Formation par rôle, modes opératoires, utilisateurs clés en renfort |
| Tolérances et limites de crédit mal réglées | Décisions écrites de la finance, ajustement après un mois |
| Démarrage en clôture annuelle | Répétition de bascule, support renforcé, report possible d'une semaine décidé à l'avance |

## Pendant le support renforcé

Chaque matin : factures fournisseurs bloquées (MRBR), factures clients non transférées (VFX3), documents en blocage crédit, livraisons en retard, stocks négatifs ou écarts, jobs en erreur (SM37).`,
    },
  ] satisfies FinalPhase[],
};
