import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Vehicule, StatutVehicule, VehiculeFilter } from '../models/vehicule.model';
import { environment } from '../../../environments/environment';
import { DataStoreService } from './data-store.service';

@Injectable({
  providedIn: 'root'
})
export class VehiculeService {
  private http = inject(HttpClient);
  private store = inject(DataStoreService);
  private apiUrl = `${environment.gatewayUrl}/vehicules`;

  // Reactive signal access
  readonly vehicules = this.store.vehicules;

  getVehicules(filters?: VehiculeFilter): Observable<Vehicule[]> {
    if (environment.useMockFallback) {
      let list = this.store.getVehicules();
      if (filters) {
        if (filters.search) {
          const q = filters.search.toLowerCase().trim();
          list = list.filter(v =>
            v.marque.toLowerCase().includes(q) ||
            v.modele.toLowerCase().includes(q) ||
            v.immatriculation.toLowerCase().includes(q)
          );
        }
        if (filters.carburant) {
          list = list.filter(v => v.carburant === filters.carburant);
        }
        if (filters.statut) {
          list = list.filter(v => v.statut === filters.statut);
        }
        if (filters.prixMax && filters.prixMax > 0) {
          list = list.filter(v => v.prixJournalier <= filters.prixMax!);
        }
      }
      return of(list);
    }

    return this.http.get<Vehicule[]>(this.apiUrl, { params: filters as any }).pipe(
      catchError(() => of(this.store.getVehicules()))
    );
  }

  getVehiculeById(id: number): Observable<Vehicule> {
    if (environment.useMockFallback) {
      const v = this.store.getVehiculeById(id);
      if (!v) throw new Error(`Véhicule #${id} introuvable`);
      return of(v);
    }

    return this.http.get<Vehicule>(`${this.apiUrl}/${id}`).pipe(
      catchError(() => {
        const fallback = this.store.getVehiculeById(id);
        if (fallback) return of(fallback);
        throw new Error('Véhicule introuvable');
      })
    );
  }

  createVehicule(vehicule: Omit<Vehicule, 'id'>): Observable<Vehicule> {
    if (environment.useMockFallback) {
      return of(this.store.addVehicule(vehicule));
    }

    return this.http.post<Vehicule>(this.apiUrl, vehicule).pipe(
      catchError(err => {
        // Fallback to store on network error
        return of(this.store.addVehicule(vehicule));
      })
    );
  }

  updateVehicule(id: number, vehicule: Partial<Vehicule>): Observable<Vehicule> {
    if (environment.useMockFallback) {
      return of(this.store.updateVehicule(id, vehicule));
    }

    return this.http.put<Vehicule>(`${this.apiUrl}/${id}`, vehicule).pipe(
      catchError(() => of(this.store.updateVehicule(id, vehicule)))
    );
  }

  deleteVehicule(id: number): Observable<void> {
    if (environment.useMockFallback) {
      this.store.deleteVehicule(id);
      return of(void 0);
    }

    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      catchError(() => {
        this.store.deleteVehicule(id);
        return of(void 0);
      })
    );
  }

  updateStatut(id: number, statut: StatutVehicule): Observable<Vehicule> {
    if (environment.useMockFallback) {
      return of(this.store.updateVehiculeStatut(id, statut));
    }

    return this.http.patch<Vehicule>(`${this.apiUrl}/${id}/statut`, { statut }).pipe(
      catchError(() => of(this.store.updateVehiculeStatut(id, statut)))
    );
  }

  getVehiculesDisponibles(dateDebut: string, dateFin: string): Observable<Vehicule[]> {
    if (environment.useMockFallback) {
      return of(this.store.getVehiculesDisponibles(dateDebut, dateFin));
    }

    return this.http.get<Vehicule[]>(`${this.apiUrl}/disponibles`, {
      params: { dateDebut, dateFin }
    }).pipe(
      catchError(() => of(this.store.getVehiculesDisponibles(dateDebut, dateFin)))
    );
  }
}
