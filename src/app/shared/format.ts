import { Appreciation } from '../core/models';

const LIBELLES_APPRECIATION: Record<Appreciation, string> = {
  BON: 'Bon',
  MOYEN: 'Moyen',
  FAIBLE: 'Faible',
};

export function libelleAppreciation(appreciation: Appreciation): string {
  return LIBELLES_APPRECIATION[appreciation];
}

export function formaterPourcentage(valeur: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'percent',
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(valeur);
}

export function formaterEntier(valeur: number): string {
  return new Intl.NumberFormat('fr-FR').format(valeur);
}
