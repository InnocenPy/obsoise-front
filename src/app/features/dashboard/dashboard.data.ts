import { Appreciation, IndicateurValeur } from '../../core/models';

export const ANNEE_OBSERVATION = 2024;

export const NOMBRE_COLLECTIVITES = 841;

/** Seuils pédagogiques du cours : Bon ≥ 80 %, Moyen ≥ 50 %. */
export function appreciationTaux(valeur: number): Appreciation {
  if (valeur >= 0.8) {
    return 'BON';
  }
  if (valeur >= 0.5) {
    return 'MOYEN';
  }
  return 'FAIBLE';
}

interface RegionTaux {
  code: string;
  nom: string;
  collectivites: number;
  tauxSessions: number;
}

/**
 * Taux fictifs de tenue des sessions (TX_SESSIONS) par région.
 * Les effectifs de collectivités reprennent l'édition OISE
 * « Nombre de collectivités territoriales par région ».
 */
const TAUX_SESSIONS_PAR_REGION: RegionTaux[] = [
  { code: 'ML-KY', nom: 'Kayes', collectivites: 66, tauxSessions: 0.72 },
  { code: 'ML-KK', nom: 'Koulikoro', collectivites: 62, tauxSessions: 0.68 },
  { code: 'ML-SK', nom: 'Sikasso', collectivites: 54, tauxSessions: 0.02 },
  { code: 'ML-SG', nom: 'Ségou', collectivites: 79, tauxSessions: 0.81 },
  { code: 'ML-MP', nom: 'Mopti', collectivites: 51, tauxSessions: 0.55 },
  { code: 'ML-TB', nom: 'Tombouctou', collectivites: 54, tauxSessions: 0.48 },
  { code: 'ML-GA', nom: 'Gao', collectivites: 45, tauxSessions: 0.41 },
  { code: 'ML-KD', nom: 'Kidal', collectivites: 31, tauxSessions: 0.33 },
  { code: 'ML-MN', nom: 'Ménaka', collectivites: 29, tauxSessions: 0.29 },
  { code: 'ML-NR', nom: 'Nioro', collectivites: 32, tauxSessions: 0.61 },
  { code: 'ML-DL', nom: 'Dioïla', collectivites: 24, tauxSessions: 0.74 },
  { code: 'ML-KT', nom: 'Kita', collectivites: 34, tauxSessions: 0.58 },
  { code: 'ML-NA', nom: 'Nara', collectivites: 15, tauxSessions: 0.52 },
  { code: 'ML-BG', nom: 'Bougouni', collectivites: 58, tauxSessions: 0.77 },
  { code: 'ML-KL', nom: 'Koutiala', collectivites: 47, tauxSessions: 0.83 },
  { code: 'ML-SN', nom: 'San', collectivites: 43, tauxSessions: 0.69 },
  { code: 'ML-DZ', nom: 'Douentza', collectivites: 25, tauxSessions: 0.46 },
  { code: 'ML-BD', nom: 'Bandiagara', collectivites: 54, tauxSessions: 0.54 },
  { code: 'ML-TD', nom: 'Taoudenni', collectivites: 31, tauxSessions: 0.38 },
  { code: 'ML-BKO', nom: 'District de Bamako', collectivites: 7, tauxSessions: 0.91 },
];

function valeurNationalePonderee(): number {
  const total = TAUX_SESSIONS_PAR_REGION.reduce(
    (somme, region) => somme + region.tauxSessions * region.collectivites,
    0,
  );
  return total / NOMBRE_COLLECTIVITES;
}

function versIndicateur(
  code: string,
  libelle: string,
  niveau: IndicateurValeur['niveau'],
  territoireCode: string,
  territoireNom: string,
  valeur: number,
): IndicateurValeur {
  return {
    code,
    libelle,
    niveau,
    territoireCode,
    territoireNom,
    annee: ANNEE_OBSERVATION,
    valeur,
    unite: 'POURCENT',
    appreciation: appreciationTaux(valeur),
  };
}

const TAUX_SESSIONS_NATIONAL = valeurNationalePonderee();

export const CARTES_TABLEAU_DE_BORD: IndicateurValeur[] = [
  {
    code: 'NB_CT',
    libelle: 'Collectivités territoriales',
    niveau: 'NATIONAL',
    territoireCode: 'ML',
    territoireNom: 'Mali',
    annee: ANNEE_OBSERVATION,
    valeur: NOMBRE_COLLECTIVITES,
    unite: 'NOMBRE',
    appreciation: 'BON',
  },
  versIndicateur(
    'TX_SESSIONS',
    'Sessions tenues',
    'NATIONAL',
    'ML',
    'Mali',
    TAUX_SESSIONS_NATIONAL,
  ),
  versIndicateur('CA_31MARS', 'CA au 31 mars', 'NATIONAL', 'ML', 'Mali', 0.71),
  versIndicateur(
    'DISPO_DONNEES',
    'Complétude des données',
    'NATIONAL',
    'ML',
    'Mali',
    0.84,
  ),
];

export const TAUX_SESSIONS_REGIONS: IndicateurValeur[] = TAUX_SESSIONS_PAR_REGION.map(
  (region) =>
    versIndicateur(
      'TX_SESSIONS',
      'Tenue des sessions',
      'REGION',
      region.code,
      region.nom,
      region.tauxSessions,
    ),
);
