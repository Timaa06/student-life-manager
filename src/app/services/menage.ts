import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { Tache } from '../models/tache';

@Injectable({ providedIn: 'root' })
export class MenageService {
  private url = '/data/menage.json';
  private taches: Tache[] = [];
  private taches$ = new BehaviorSubject<Tache[]>([]);

  constructor(private http: HttpClient) {
    this.http.get<Tache[]>(this.url).subscribe(data => {
      this.taches = data;
      this.taches$.next(this.taches);
    });
  }

  getTaches(): Observable<Tache[]> {
    return this.taches$.asObservable();
  }

  ajouter(t: Tache) {
    this.taches.push(t);
    this.taches$.next([...this.taches]);
  }

  supprimer(id: number) {
    this.taches = this.taches.filter(t => t.id !== id);
    this.taches$.next([...this.taches]);
  }
}