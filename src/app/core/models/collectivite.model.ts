export type TypeCollectivite = 'COMMUNE' | 'CONSEIL_REGIONAL' | 'DISTRICT';

/** Vue d'une collectivité territoriale telle que l'API la renverra. */
export interface Collectivite {
  id: number;
  code: string;
  nom: string;
  type: TypeCollectivite;
  regionCode: string;
  cercleCode: string | null;
}
