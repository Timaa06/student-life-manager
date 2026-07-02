import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RefrigerateurService } from '../../services/refrigerateur';
import { Aliment } from '../../models/aliment';

@Component({
  selector: 'app-refrigerateur',
  imports: [CommonModule, FormsModule],
  templateUrl: './refrigerateur.html',
  styleUrl: './refrigerateur.css'
})
export class RefrigerateurComponent implements OnInit {
  aliments: Aliment[] = [];
  alimentsFiltres: Aliment[] = [];
  recherche: string = '';
  nouvelAliment: Aliment = this.initAliment();

  constructor(private refrigerateurService: RefrigerateurService) {}

  ngOnInit() {
    this.refrigerateurService.getAliments().subscribe((data: Aliment[]) => {
      this.aliments = data;
      this.alimentsFiltres = [...data];
    });
  }

  initAliment(): Aliment {
    return { id: 0, nom: '', quantite: 0, unite: '', dateExpiration: '', categorie: '', seuilAlerte: 0 };
  }

  filtrer() {
    const q = this.recherche.toLowerCase();
    this.alimentsFiltres = this.aliments.filter(a =>
      a.nom.toLowerCase().includes(q) || a.categorie.toLowerCase().includes(q)
    );
  }

  estExpireBientot(date: string): boolean {
    const diff = (new Date(date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24);
    return diff <= 3 && diff >= 0;
  }

  estExpire(date: string): boolean {
    return new Date(date) < new Date();
  }

  estEnAlerte(a: Aliment): boolean {
    return a.quantite <= a.seuilAlerte;
  }

  ajouterAliment() {
    if (!this.nouvelAliment.nom) return;
    this.nouvelAliment.id = Date.now();
    this.refrigerateurService.ajouter({ ...this.nouvelAliment });
    this.nouvelAliment = this.initAliment();
  }

  supprimerAliment(id: number) {
    this.refrigerateurService.supprimer(id);
  }
}