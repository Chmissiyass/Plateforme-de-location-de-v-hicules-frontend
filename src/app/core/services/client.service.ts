import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Client, ClientEligibility, CategorieClient } from '../models/client.model';
import { environment } from '../../../environments/environment';
import { DataStoreService } from './data-store.service';

@Injectable({
  providedIn: 'root'
})
export class ClientService {
  private http = inject(HttpClient);
  private store = inject(DataStoreService);
  private apiUrl = `${environment.gatewayUrl}/clients`;

  readonly clients = this.store.clients;

  getClients(search?: string): Observable<Client[]> {
    if (environment.useMockFallback) {
      let list = this.store.getClients();
      if (search && search.trim()) {
        const q = search.toLowerCase().trim();
        list = list.filter(c =>
          c.nom.toLowerCase().includes(q) ||
          c.prenom.toLowerCase().includes(q) ||
          c.cin.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q) ||
          c.numeroPermis.toLowerCase().includes(q)
        );
      }
      return of(list);
    }

    return this.http.get<Client[]>(this.apiUrl, { params: search ? { q: search } : {} }).pipe(
      catchError(() => of(this.store.getClients()))
    );
  }

  getClientById(id: number): Observable<Client> {
    if (environment.useMockFallback) {
      const c = this.store.getClientById(id);
      if (!c) throw new Error(`Client #${id} introuvable`);
      return of(c);
    }

    return this.http.get<Client>(`${this.apiUrl}/${id}`).pipe(
      catchError(() => {
        const c = this.store.getClientById(id);
        if (c) return of(c);
        throw new Error('Client introuvable');
      })
    );
  }

  createClient(client: Omit<Client, 'id' | 'dateInscription'>): Observable<Client> {
    if (environment.useMockFallback) {
      return of(this.store.addClient(client));
    }

    return this.http.post<Client>(this.apiUrl, client).pipe(
      catchError(() => of(this.store.addClient(client)))
    );
  }

  updateClient(id: number, client: Partial<Client>): Observable<Client> {
    if (environment.useMockFallback) {
      return of(this.store.updateClient(id, client));
    }

    return this.http.put<Client>(`${this.apiUrl}/${id}`, client).pipe(
      catchError(() => of(this.store.updateClient(id, client)))
    );
  }

  deleteClient(id: number): Observable<void> {
    if (environment.useMockFallback) {
      this.store.deleteClient(id);
      return of(void 0);
    }

    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      catchError(() => {
        this.store.deleteClient(id);
        return of(void 0);
      })
    );
  }

  checkEligibility(id: number): Observable<ClientEligibility> {
    if (environment.useMockFallback) {
      return of(this.store.checkEligibility(id));
    }

    return this.http.get<ClientEligibility>(`${this.apiUrl}/${id}/eligibilite`).pipe(
      catchError(() => of(this.store.checkEligibility(id)))
    );
  }

  updateCategorie(id: number, categorie: CategorieClient): Observable<Client> {
    if (environment.useMockFallback) {
      return of(this.store.updateClientCategorie(id, categorie));
    }

    return this.http.patch<Client>(`${this.apiUrl}/${id}/categorie`, { categorie }).pipe(
      catchError(() => of(this.store.updateClientCategorie(id, categorie)))
    );
  }
}
