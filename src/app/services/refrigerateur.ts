import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { Aliment } from '../models/aliment';

@Injectable({ providedIn: 'root' })
export class RefrigerateurService {
  private url = '/data/frigo.json';
  private aliments: Aliment[] = [];
  private aliments$ = new BehaviorSubject<Aliment[]>([]);

  constructor(private http: HttpClient) {
    this.http.get<Aliment[]>(this.url).subscribe(data => {
      this.aliments = data;
      this.aliments$.next(this.aliments);
    });
  }

  getAliments(): Observable<Aliment[]> {
    return this.aliments$.asObservable();
  }

  ajouter(a: Aliment) {
    this.aliments.push(a);
    this.aliments$.next([...this.aliments]);
  }

  supprimer(id: number) {
    this.aliments = this.aliments.filter(a => a.id !== id);
    this.aliments$.next([...this.aliments]);
  }
}