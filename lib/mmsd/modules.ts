import type { ModuleMeta } from "./types";

export const MODULES: ModuleMeta[] = [
  { id: "m1", slug: "fondamentaux", title: "Fondamentaux SAP, GUI et Fiori", short: "Fondamentaux", icon: "◈", weeks: [1], color: "bg-sky-500",
    description: "Ce qu'est SAP S/4HANA, le métier de consultant, la navigation dans SAP GUI et dans le Fiori Launchpad, les nouveautés S/4HANA." },
  { id: "m2", slug: "structure", title: "Structure organisationnelle et SPRO", short: "Structure", icon: "▣", weeks: [1], color: "bg-indigo-500",
    description: "Mandant, société, division, magasin, organisation d'achats, domaine commercial, poste d'expédition, et premier contact avec le guide de paramétrage (IMG)." },
  { id: "m3", slug: "donnees-mm", title: "MM : données de base", short: "Données MM", icon: "◎", weeks: [2], color: "bg-violet-500",
    description: "Fiche article et ses vues, Business Partner fournisseur, fiche infos-achats, répertoire des sources." },
  { id: "m4", slug: "achats", title: "MM : achats", short: "Achats", icon: "◇", weeks: [2, 3], color: "bg-fuchsia-500",
    description: "Demande d'achat, commande, types de documents, contrats et programmes de livraison, stratégie de libération." },
  { id: "m5", slug: "stocks", title: "MM : stocks et valorisation", short: "Stocks", icon: "▤", weeks: [3], color: "bg-rose-500",
    description: "Codes mouvement, MIGO, types de stock, transferts, inventaire, valorisation et détermination automatique des comptes (OBYC)." },
  { id: "m6", slug: "factures-p2p", title: "MM : factures, MRP et P2P complet", short: "Factures & P2P", icon: "◉", weeks: [4], color: "bg-amber-500",
    description: "Contrôle des factures (MIRO), tolérances et blocages, compte GR/IR, bases du MRP, processus spéciaux et cycle Procure-to-Pay de bout en bout." },
  { id: "m7", slug: "ventes", title: "SD : données de base et documents de vente", short: "Ventes", icon: "▦", weeks: [5], color: "bg-lime-600",
    description: "Business Partner client, fonctions partenaires, commande client, types de documents et de poste, contrôle de copie, incomplétude, contrôle de disponibilité." },
  { id: "m8", slug: "tarification", title: "SD : tarification", short: "Tarification", icon: "⬡", weeks: [6], color: "bg-teal-600",
    description: "Technique des conditions, tables, séquences d'accès, types de condition, schéma de calcul et sa détermination." },
  { id: "m9", slug: "expedition-facturation", title: "SD : expédition, facturation et O2C complet", short: "Expédition & facturation", icon: "⚙", weeks: [6, 7], color: "bg-slate-600",
    description: "Livraison, picking, sortie de marchandises, facturation, détermination des comptes de produits (VKOA), retours, crédit et cycle Order-to-Cash de bout en bout." },
  { id: "m10", slug: "integration-consultant", title: "Intégration, métier de consultant et cas final", short: "Intégration & cas final", icon: "★", weeks: [7, 8], color: "bg-[#E8231A]",
    description: "Liens MM-SD-FI, transfert entre divisions, vente par tiers, transports, méthode SAP Activate, révisions, examen blanc et cas final." },
];

export const MODULE_BY_ID: Record<string, ModuleMeta> = Object.fromEntries(MODULES.map((m) => [m.id, m]));

export const LEVEL_LABEL: Record<string, string> = {
  debutant: "Débutant",
  intermediaire: "Intermédiaire",
  avance: "Avancé",
};

export const KIND_LABEL: Record<string, string> = {
  lecon: "Leçon",
  exercice: "Exercice",
  simulation: "Simulation métier",
  quiz: "Quiz",
  cas: "Cas pratique",
};

/** Titre de chaque journée : [semaine][jour] */
export const DAY_TITLES: Record<string, string> = {
  "1-1": "Découvrir SAP S/4HANA et le métier de consultant",
  "1-2": "Naviguer dans SAP GUI",
  "1-3": "Fiori et les nouveautés S/4HANA",
  "1-4": "Structure organisationnelle côté achats et stocks",
  "1-5": "Structure organisationnelle côté ventes et SPRO",
  "2-1": "La fiche article",
  "2-2": "Le Business Partner fournisseur",
  "2-3": "Fiche infos-achats et répertoire des sources",
  "2-4": "Demande d'achat et commande",
  "2-5": "Paramétrer les documents d'achat",
  "3-1": "Contrats, programmes de livraison et appels d'offres",
  "3-2": "Stratégie de libération",
  "3-3": "Mouvements de stock et MIGO",
  "3-4": "Types de stock, transferts et inventaire",
  "3-5": "Valorisation et détermination des comptes",
  "4-1": "Contrôle des factures",
  "4-2": "Tolérances, blocages et compte GR/IR",
  "4-3": "Les bases du MRP",
  "4-4": "Processus d'achat spéciaux",
  "4-5": "Bilan MM : le P2P de bout en bout",
  "5-1": "Le Business Partner client",
  "5-2": "Données de vente de l'article",
  "5-3": "La commande client",
  "5-4": "Types de documents et types de poste",
  "5-5": "Contrôle de copie, incomplétude et disponibilité",
  "6-1": "La technique des conditions",
  "6-2": "Le schéma de calcul",
  "6-3": "Atelier tarification",
  "6-4": "Livraison et sortie de marchandises",
  "6-5": "Paramétrer l'expédition",
  "7-1": "Facturation et comptes de produits",
  "7-2": "Retours, crédit et O2C de bout en bout",
  "7-3": "Intégration MM, SD et FI",
  "7-4": "Tables, transports et analyse d'incidents",
  "7-5": "Méthode projet et posture de consultant",
  "8-1": "Révision générale MM",
  "8-2": "Révision générale SD",
  "8-3": "Cas final : structure et P2P",
  "8-4": "Cas final : O2C, intégration et soutenance",
  "8-5": "Examen blanc, entretien et synthèse",
};

export const WEEK_THEMES: Record<number, string> = {
  1: "Fondamentaux, navigation et structure",
  2: "Données de base MM et achats",
  3: "Achats avancés, stocks et valorisation",
  4: "Factures, MRP et P2P complet",
  5: "Données de base SD et documents de vente",
  6: "Tarification et expédition",
  7: "Facturation, O2C complet et intégration",
  8: "Révisions, cas final et certification",
};
