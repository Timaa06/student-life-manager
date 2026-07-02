import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { Depense } from '../models/depense';

@Injectable({ providedIn: 'root' })
export class DepensesService {
  private url = '/data/depenses.json';
  private depenses: Depense[] = [];
  private depenses$ = new BehaviorSubject<Depense[]>([]);

  constructor(private http: HttpClient) {
    this.http.get<Depense[]>(this.url).subscribe(data => {
      this.depenses = data;
      this.depenses$.next(this.depenses);
    });
  }

  getDepenses(): Observable<Depense[]> {
    return this.depenses$.asObservable();
  }

  ajouter(d: Depense) {
    this.depenses.push(d);
    this.depenses$.next([...this.depenses]);
  }

  supprimer(id: number) {
    this.depenses = this.depenses.filter(d => d.id !== id);
    this.depenses$.next([...this.depenses]);
  }
}