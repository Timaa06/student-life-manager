import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { Objet } from '../models/objet';

@Injectable({ providedIn: 'root' })
export class ChambreService {
  private url = '/data/objets.json';
  private objets: Objet[] = [];
  private objets$ = new BehaviorSubject<Objet[]>([]);

  constructor(private http: HttpClient) {
    this.http.get<Objet[]>(this.url).subscribe(data => {
      this.objets = data;
      this.objets$.next(this.objets);
    });
  }

  getObjets(): Observable<Objet[]> {
    return this.objets$.asObservable();
  }

  ajouter(o: Objet) {
    this.objets.push(o);
    this.objets$.next([...this.objets]);
  }

  supprimer(id: number) {
    this.objets = this.objets.filter(o => o.id !== id);
    this.objets$.next([...this.objets]);
  }

  updateObjet(objet: Objet) {
    const index = this.objets.findIndex(o => o.id === objet.id);
    if (index !== -1) {
      this.objets[index] = objet;
      this.objets$.next([...this.objets]);
    }
  }
}