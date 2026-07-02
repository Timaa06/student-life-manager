import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ChambreService } from '../../services/chambre';
import { DepensesService } from '../../services/depenses';
import { CoursesService } from '../../services/courses';
import { MenageService } from '../../services/menage';
import { RefrigerateurService } from '../../services/refrigerateur';
import { GardeRobeService } from '../../services/garde-robe';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  nom: string = '';
  nomSaisi: string = '';
  nomConfirme: boolean = false;
  isBrowser: boolean;

  nbObjets = 0;
  nbObjetsNonRanges = 0;
  totalDepensesMois = 0;
  nbCoursesRestantes = 0;
  nbTachesEnAttente = 0;
  nbAlimentsExpiresBientot = 0;
  nbVetementsDisponibles = 0;

  constructor(
    private chambreService: ChambreService,
    private depensesService: DepensesService,
    private coursesService: CoursesService,
    private menageService: MenageService,
    private refrigerateurService: RefrigerateurService,
    private gardeRobeService: GardeRobeService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit() {
    if (this.isBrowser) {
      const nomSauvegarde = localStorage.getItem('etudiant_nom');
      if (nomSauvegarde) {
        this.nom = nomSauvegarde;
        this.nomConfirme = true;
      }
    }

    this.chambreService.getObjets().subscribe(data => {
      this.nbObjets = data.length;
      this.nbObjetsNonRanges = data.filter(o => !o.range).length;
    });

    this.depensesService.getDepenses().subscribe(data => {
      const mois = new Date().toISOString().slice(0, 7);
      this.totalDepensesMois = data
        .filter(d => d.date.startsWith(mois))
        .reduce((sum, d) => sum + d.montant, 0);
    });

    this.coursesService.getProduits().subscribe(data => {
      this.nbCoursesRestantes = data.filter(p => !p.achete).length;
    });

    this.menageService.getTaches().subscribe(data => {
      this.nbTachesEnAttente = data.filter(t => t.statut === 'en attente').length;
    });

    this.refrigerateurService.getAliments().subscribe(data => {
      this.nbAlimentsExpiresBientot = data.filter(a => {
        const diff = (new Date(a.dateExpiration).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24);
        return diff <= 3 && diff >= 0;
      }).length;
    });

    this.gardeRobeService.getVetements().subscribe(data => {
      this.nbVetementsDisponibles = data.filter(v => v.disponible).length;
    });
  }

  confirmerNom() {
    if (!this.nomSaisi.trim()) return;
    this.nom = this.nomSaisi.trim();
    if (this.isBrowser) {
      localStorage.setItem('etudiant_nom', this.nom);
    }
    this.nomConfirme = true;
  }

  changerNom() {
    this.nomSaisi = '';
    this.nomConfirme = false;
    if (this.isBrowser) {
      localStorage.removeItem('etudiant_nom');
    }
  }

  getHeure(): string {
    const h = new Date().getHours();
    if (h < 12) return 'Bonjour';
    if (h < 18) return 'Bon après-midi';
    return 'Bonsoir';
  }
}