import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { Produit } from '../models/produit';

@Injectable({ providedIn: 'root' })
export class CoursesService {
  private url = '/data/courses.json';
  private produits: Produit[] = [];
  private produits$ = new BehaviorSubject<Produit[]>([]);

  constructor(private http: HttpClient) {
    this.http.get<Produit[]>(this.url).subscribe(data => {
      this.produits = data;
      this.produits$.next(this.produits);
    });
  }

  getProduits(): Observable<Produit[]> {
    return this.produits$.asObservable();
  }

  ajouter(p: Produit) {
    this.produits.push(p);
    this.produits$.next([...this.produits]);
  }

  supprimer(id: number) {
    this.produits = this.produits.filter(p => p.id !== id);
    this.produits$.next([...this.produits]);
  }
}