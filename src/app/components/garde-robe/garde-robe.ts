import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GardeRobeService } from '../../services/garde-robe';
import { Vetement } from '../../models/vetement';

@Component({
  selector: 'app-garde-robe',
  imports: [CommonModule, FormsModule],
  templateUrl: './garde-robe.html',
  styleUrl: './garde-robe.css'
})
export class GardeRobe implements OnInit {
  vetements: Vetement[] = [];
  vetementsFiltres: Vetement[] = [];
  typeFiltre: string = '';
  types: string[] = ['Haut', 'Pantalon', 'Robe', 'Veste', 'Chaussures', 'Accessoire'];
  nouveauVetement: Vetement = this.initVetement();

  constructor(private gardeRobeService: GardeRobeService) {}

  ngOnInit() {
    this.gardeRobeService.getVetements().subscribe((data: Vetement[]) => {
      this.vetements = data;
      this.vetementsFiltres = [...data];
    });
  }

  initVetement(): Vetement {
    return { id: 0, nom: '', type: '', couleur: '', disponible: true, tenueDuJour: false };
  }

  filtrer() {
    if (!this.typeFiltre) {
      this.vetementsFiltres = [...this.vetements];
    } else {
      this.vetementsFiltres = this.vetements.filter(v => v.type === this.typeFiltre);
    }
  }

  getTenueDuJour(): Vetement[] {
    return this.vetements.filter(v => v.tenueDuJour);
  }

  toggleTenueDuJour(vetement: Vetement) {
    vetement.tenueDuJour = !vetement.tenueDuJour;
  }

  toggleDisponible(vetement: Vetement) {
    vetement.disponible = !vetement.disponible;
  }

  getNbDisponibles(): number {
    return this.vetements.filter(v => v.disponible).length;
  }

  ajouter() {
    if (!this.nouveauVetement.nom) return;
    this.nouveauVetement.id = Date.now();
    this.gardeRobeService.ajouter({ ...this.nouveauVetement });
    this.nouveauVetement = this.initVetement();
  }

  supprimer(id: number) {
    this.gardeRobeService.supprimer(id);
  }
}