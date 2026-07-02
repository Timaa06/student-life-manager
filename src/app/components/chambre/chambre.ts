import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChambreService } from '../../services/chambre';
import { Objet } from '../../models/objet';

@Component({
  selector: 'app-chambre',
  imports: [CommonModule, FormsModule],
  templateUrl: './chambre.html',
  styleUrl: './chambre.css'
})
export class Chambre implements OnInit {
  objets: Objet[] = [];
  objetsFiltres: Objet[] = [];
  recherche: string = '';
  nouvelObjet: Objet = this.initObjet();

  constructor(private chambreService: ChambreService) {}

  ngOnInit() {
    this.chambreService.getObjets().subscribe((data: Objet[]) => {
      this.objets = data;
      this.objetsFiltres = [...data];
    });
  }

  initObjet(): Objet {
    return { id: 0, nom: '', emplacement: '', range: false };
  }

  filtrer() {
    const q = this.recherche.toLowerCase();
    this.objetsFiltres = this.objets.filter(o =>
      o.nom.toLowerCase().includes(q) || o.emplacement.toLowerCase().includes(q)
    );
  }

  toggleRange(objet: Objet) {
    objet.range = !objet.range;
    this.chambreService.updateObjet(objet);
  }

  ajouter() {
    if (!this.nouvelObjet.nom) return;
    this.nouvelObjet.id = Date.now();
    this.chambreService.ajouter({ ...this.nouvelObjet });
    this.nouvelObjet = this.initObjet();
  }

  supprimer(id: number) {
    this.chambreService.supprimer(id);
  }

  getNbRanges(): number {
    return this.objets.filter(o => o.range).length;
  }

  getNbNonRanges(): number {
    return this.objets.filter(o => !o.range).length;
  }
}