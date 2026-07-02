export interface Aliment {
  id: number;
  nom: string;
  quantite: number;
  unite: string;
  dateExpiration: string;
  categorie: string;
  seuilAlerte: number;
}