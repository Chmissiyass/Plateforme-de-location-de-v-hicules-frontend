import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { DashboardStats } from '../models/stats.model';
import { environment } from '../../../environments/environment';
import { DataStoreService } from './data-store.service';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private http = inject(HttpClient);
  private store = inject(DataStoreService);
  private apiUrl = `${environment.gatewayUrl}/locations/statistiques`;

  readonly stats = this.store.dashboardStats;

  getStats(): Observable<DashboardStats> {
    if (environment.useMockFallback) {
      return of(this.store.dashboardStats());
    }

    return this.http.get<DashboardStats>(this.apiUrl).pipe(
      catchError(() => of(this.store.dashboardStats()))
    );
  }
}
