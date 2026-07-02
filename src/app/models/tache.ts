export interface Tache {
  id: number;
  nom: string;
  piece: string;
  datePrevue: string;
  statut: 'terminé' | 'en attente';
  assigneA: string;
}