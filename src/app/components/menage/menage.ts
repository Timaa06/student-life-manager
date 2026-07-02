import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MenageService } from '../../services/menage';
import { Tache } from '../../models/tache';

@Component({
  selector: 'app-menage',
  imports: [CommonModule, FormsModule],
  templateUrl: './menage.html',
  styleUrl: './menage.css'
})
export class Menage implements OnInit {
  taches: Tache[] = [];
  tachesFiltrees: Tache[] = [];
  pieceFiltre: string = '';
  pieces: string[] = ['Salon', 'Cuisine', 'Chambre', 'Salle de bain', 'Couloir'];
  nouvelleTache: Tache = this.initTache();

  constructor(private menageService: MenageService) {}

  ngOnInit() {
    this.menageService.getTaches().subscribe((data: Tache[]) => {
      this.taches = data;
      this.tachesFiltrees = [...data];
    });
  }

  initTache(): Tache {
    return { id: 0, nom: '', piece: '', datePrevue: '', statut: 'en attente', assigneA: '' };
  }

  filtrer() {
    if (!this.pieceFiltre) {
      this.tachesFiltrees = [...this.taches];
    } else {
      this.tachesFiltrees = this.taches.filter(t => t.piece === this.pieceFiltre);
    }
  }

  toggleStatut(tache: Tache) {
    tache.statut = tache.statut === 'terminé' ? 'en attente' : 'terminé';
  }

  getNbTerminees(): number {
    return this.taches.filter(t => t.statut === 'terminé').length;
  }

  getNbEnAttente(): number {
    return this.taches.filter(t => t.statut === 'en attente').length;
  }

  ajouter() {
    if (!this.nouvelleTache.nom) return;
    this.nouvelleTache.id = Date.now();
    this.menageService.ajouter({ ...this.nouvelleTache });
    this.nouvelleTache = this.initTache();
  }

  supprimer(id: number) {
    this.menageService.supprimer(id);
  }
}