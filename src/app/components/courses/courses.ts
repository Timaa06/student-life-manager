import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CoursesService } from '../../services/courses';
import { Produit } from '../../models/produit';

@Component({
  selector: 'app-courses',
  imports: [CommonModule, FormsModule],
  templateUrl: './courses.html',
  styleUrl: './courses.css'
})
export class Courses implements OnInit {
  produits: Produit[] = [];
  produitsFiltres: Produit[] = [];
  categorieFiltre: string = '';
  categories: string[] = ['Alimentaire', 'Hygiène', 'Maison', 'Autre'];
  nouveauProduit: Produit = this.initProduit();

  constructor(private coursesService: CoursesService) {}

  ngOnInit() {
    this.coursesService.getProduits().subscribe((data: Produit[]) => {
      this.produits = data;
      this.produitsFiltres = [...data];
    });
  }

  initProduit(): Produit {
    return { id: 0, nom: '', categorie: '', quantite: 1, prix: 0, achete: false };
  }

  filtrer() {
    if (!this.categorieFiltre) {
      this.produitsFiltres = [...this.produits];
    } else {
      this.produitsFiltres = this.produits.filter(p => p.categorie === this.categorieFiltre);
    }
  }

  toggleAchete(produit: Produit) {
    produit.achete = !produit.achete;
  }

  getBudgetTotal(): number {
    return this.produits.reduce((sum, p) => sum + p.prix * p.quantite, 0);
  }

  getBudgetAchete(): number {
    return this.produits.filter(p => p.achete).reduce((sum, p) => sum + p.prix * p.quantite, 0);
  }

  getNbAchetes(): number {
    return this.produits.filter(p => p.achete).length;
  }

  ajouter() {
    if (!this.nouveauProduit.nom) return;
    this.nouveauProduit.id = Date.now();
    this.coursesService.ajouter({ ...this.nouveauProduit });
    this.nouveauProduit = this.initProduit();
  }

  supprimer(id: number) {
    this.coursesService.supprimer(id);
  }
}