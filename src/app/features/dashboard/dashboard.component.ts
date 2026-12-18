import { Component } from '@angular/core';
import { IndicateurValeur } from '../../core/models';
import {
  formaterEntier,
  formaterPourcentage,
  libelleAppreciation,
} from '../../shared/format';
import {
  ANNEE_OBSERVATION,
  CARTES_TABLEAU_DE_BORD,
  TAUX_SESSIONS_REGIONS,
} from './dashboard.data';

export interface CarteIndicateurVue {
  code: string;
  libelle: string;
  valeurAffichee: string;
  appreciationLibelle: string;
  appreciation: IndicateurValeur['appreciation'];
  montrerAppreciation: boolean;
}

export interface LigneTauxRegionVue {
  territoireCode: string;
  territoireNom: string;
  tauxAffiche: string;
  appreciation: IndicateurValeur['appreciation'];
  appreciationLibelle: string;
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {
  readonly annee = ANNEE_OBSERVATION;
  readonly titre = 'Tableau de bord';
  readonly sousTitre =
    'Chiffres clés de l’année et taux de tenue des sessions par région.';
  readonly mentionDonnees =
    'Données fictives de la séance 1. Elles seront remplacées par l’API OISE.';

  readonly cartes: CarteIndicateurVue[] = CARTES_TABLEAU_DE_BORD.map((indicateur) =>
    this.versCarte(indicateur),
  );

  readonly lignesRegions: LigneTauxRegionVue[] = TAUX_SESSIONS_REGIONS.map(
    (indicateur) => this.versLigne(indicateur),
  );

  private versCarte(indicateur: IndicateurValeur): CarteIndicateurVue {
    const estEffectif = indicateur.unite === 'NOMBRE';
    return {
      code: indicateur.code,
      libelle: indicateur.libelle,
      valeurAffichee: estEffectif
        ? formaterEntier(indicateur.valeur)
        : formaterPourcentage(indicateur.valeur),
      appreciation: indicateur.appreciation,
      appreciationLibelle: libelleAppreciation(indicateur.appreciation),
      montrerAppreciation: !estEffectif,
    };
  }

  private versLigne(indicateur: IndicateurValeur): LigneTauxRegionVue {
    return {
      territoireCode: indicateur.territoireCode,
      territoireNom: indicateur.territoireNom,
      tauxAffiche: formaterPourcentage(indicateur.valeur),
      appreciation: indicateur.appreciation,
      appreciationLibelle: libelleAppreciation(indicateur.appreciation),
    };
  }
}
