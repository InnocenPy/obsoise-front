/** Enveloppe paginée renvoyée par l'API (le T décrit le contenu). */
export interface PageResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}
