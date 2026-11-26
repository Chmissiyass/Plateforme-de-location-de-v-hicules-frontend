import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Location, SimulationRequest, SimulationResult, ReturnRequest, ReturnResult } from '../models/location.model';
import { environment } from '../../../environments/environment';
import { DataStoreService } from './data-store.service';

@Injectable({
  providedIn: 'root'
})
export class LocationService {
  private http = inject(HttpClient);
  private store = inject(DataStoreService);
  private apiUrl = `${environment.gatewayUrl}/locations`;

  readonly locations = this.store.locations;
  readonly enrichedLocations = this.store.enrichedLocations;

  getLocations(filters?: { statut?: string; clientId?: number; vehiculeId?: number }): Observable<Location[]> {
    if (environment.useMockFallback) {
      let list = this.store.enrichedLocations();
      if (filters) {
        if (filters.statut) {
          list = list.filter(l => l.statut === filters.statut);
        }
        if (filters.clientId) {
          list = list.filter(l => l.clientId === filters.clientId);
        }
        if (filters.vehiculeId) {
          list = list.filter(l => l.vehiculeId === filters.vehiculeId);
        }
      }
      return of(list);
    }

    return this.http.get<Location[]>(this.apiUrl, { params: filters as any }).pipe(
      catchError(() => of(this.store.enrichedLocations()))
    );
  }

  getLocationById(id: number): Observable<Location> {
    if (environment.useMockFallback) {
      const loc = this.store.getLocationById(id);
      if (!loc) throw new Error(`Location #${id} introuvable`);
      return of(loc);
    }

    return this.http.get<Location>(`${this.apiUrl}/${id}`).pipe(
      catchError(() => {
        const l = this.store.getLocationById(id);
        if (l) return of(l);
        throw new Error('Location introuvable');
      })
    );
  }

  simulatePrice(req: SimulationRequest): Observable<SimulationResult> {
    if (environment.useMockFallback) {
      return of(this.store.simulatePrice(req));
    }

    return this.http.post<SimulationResult>(`${this.apiUrl}/simulation`, req).pipe(
      catchError(() => of(this.store.simulatePrice(req)))
    );
  }

  createLocation(data: { clientId: number; vehiculeId: number; dateDebut: string; dateFinPrevue: string }): Observable<Location> {
    if (environment.useMockFallback) {
      return of(this.store.createLocation(data));
    }

    return this.http.post<Location>(this.apiUrl, data).pipe(
      catchError(() => of(this.store.createLocation(data)))
    );
  }

  startRental(id: number): Observable<Location> {
    if (environment.useMockFallback) {
      return of(this.store.startLocation(id));
    }

    return this.http.patch<Location>(`${this.apiUrl}/${id}/depart`, {}).pipe(
      catchError(() => of(this.store.startLocation(id)))
    );
  }

  returnRental(id: number, req: ReturnRequest): Observable<ReturnResult> {
    if (environment.useMockFallback) {
      return of(this.store.returnVehicle(id, req));
    }

    return this.http.patch<ReturnResult>(`${this.apiUrl}/${id}/retour`, req).pipe(
      catchError(() => of(this.store.returnVehicle(id, req)))
    );
  }

  cancelRental(id: number): Observable<Location> {
    if (environment.useMockFallback) {
      return of(this.store.cancelLocation(id));
    }

    return this.http.patch<Location>(`${this.apiUrl}/${id}/annulation`, {}).pipe(
      catchError(() => of(this.store.cancelLocation(id)))
    );
  }
}
