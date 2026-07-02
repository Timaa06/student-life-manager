import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { Vetement } from '../models/vetement';

@Injectable({ providedIn: 'root' })
export class GardeRobeService {
  private url = '/data/vetements.json';
  private vetements: Vetement[] = [];
  private vetements$ = new BehaviorSubject<Vetement[]>([]);

  constructor(private http: HttpClient) {
    this.http.get<Vetement[]>(this.url).subscribe(data => {
      this.vetements = data;
      this.vetements$.next(this.vetements);
    });
  }

  getVetements(): Observable<Vetement[]> {
    return this.vetements$.asObservable();
  }

  ajouter(v: Vetement) {
    this.vetements.push(v);
    this.vetements$.next([...this.vetements]);
  }

  supprimer(id: number) {
    this.vetements = this.vetements.filter(v => v.id !== id);
    this.vetements$.next([...this.vetements]);
  }
}