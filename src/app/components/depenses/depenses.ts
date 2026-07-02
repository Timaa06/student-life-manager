import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DepensesService } from '../../services/depenses';
import { Depense } from '../../models/depense';

@Component({
  selector: 'app-depenses',
  imports: [CommonModule, FormsModule],
  templateUrl: './depenses.html',
  styleUrl: './depenses.css'
})
export class Depenses implements OnInit {
  depenses: Depense[] = [];
  depensesFiltrees: Depense[] = [];
  categorieFiltre: string = '';
  categories: string[] = ['Alimentation', 'Transport', 'Études', 'Loisirs', 'Santé', 'Autre'];
  nouvelleDepense: Depense = this.initDepense();

  constructor(private depensesService: DepensesService) {}

  ngOnInit() {
    this.depensesService.getDepenses().subscribe((data: Depense[]) => {
      this.depenses = data;
      this.depensesFiltrees = [...data];
    });
  }

  initDepense(): Depense {
    return { id: 0, description: '', montant: 0, categorie: '', date: '' };
  }

  filtrerParCategorie() {
    if (!this.categorieFiltre) {
      this.depensesFiltrees = [...this.depenses];
    } else {
      this.depensesFiltrees = this.depenses.filter(d => d.categorie === this.categorieFiltre);
    }
  }

  getTotalJour(): number {
    const today = new Date().toISOString().split('T')[0];
    return this.depenses.filter(d => d.date === today).reduce((sum, d) => sum + d.montant, 0);
  }

  getTotalMois(): number {
    const mois = new Date().toISOString().slice(0, 7);
    return this.depenses.filter(d => d.date.startsWith(mois)).reduce((sum, d) => sum + d.montant, 0);
  }

  getTotalAnnee(): number {
    const annee = new Date().getFullYear().toString();
    return this.depenses.filter(d => d.date.startsWith(annee)).reduce((sum, d) => sum + d.montant, 0);
  }

  ajouter() {
    if (!this.nouvelleDepense.description || !this.nouvelleDepense.montant) return;
    this.nouvelleDepense.id = Date.now();
    this.depensesService.ajouter({ ...this.nouvelleDepense });
    this.nouvelleDepense = this.initDepense();
  }

  supprimer(id: number) {
    this.depensesService.supprimer(id);
  }
}