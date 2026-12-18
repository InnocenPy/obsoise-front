import { Appreciation } from './appreciation.model';

export type NiveauTerritoire = 'NATIONAL' | 'REGION' | 'CERCLE' | 'COMMUNE';

export type UniteIndicateur = 'POURCENT' | 'JOURS' | 'NOMBRE';

/** Valeur d'un indicateur pour un territoire et une année. */
export interface IndicateurValeur {
  code: string;
  libelle: string;
  niveau: NiveauTerritoire;
  territoireCode: string;
  territoireNom: string;
  annee: number;
  valeur: number;
  unite: UniteIndicateur;
  appreciation: Appreciation;
}
