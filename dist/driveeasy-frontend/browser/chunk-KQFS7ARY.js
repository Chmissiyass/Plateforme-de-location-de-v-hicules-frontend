import {
  environment
} from "./chunk-O2XZWFHP.js";
import {
  DataStoreService,
  HttpClient
} from "./chunk-PE4WWOL6.js";
import {
  Injectable,
  catchError,
  inject,
  of,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-FRSAQ5AN.js";

// src/app/core/services/vehicule.service.ts
var VehiculeService = class _VehiculeService {
  http = inject(HttpClient);
  store = inject(DataStoreService);
  apiUrl = `${environment.gatewayUrl}/vehicules`;
  // Reactive signal access
  vehicules = this.store.vehicules;
  getVehicules(filters) {
    if (environment.useMockFallback) {
      let list = this.store.getVehicules();
      if (filters) {
        if (filters.search) {
          const q = filters.search.toLowerCase().trim();
          list = list.filter((v) => v.marque.toLowerCase().includes(q) || v.modele.toLowerCase().includes(q) || v.immatriculation.toLowerCase().includes(q));
        }
        if (filters.carburant) {
          list = list.filter((v) => v.carburant === filters.carburant);
        }
        if (filters.statut) {
          list = list.filter((v) => v.statut === filters.statut);
        }
        if (filters.prixMax && filters.prixMax > 0) {
          list = list.filter((v) => v.prixJournalier <= filters.prixMax);
        }
      }
      return of(list);
    }
    return this.http.get(this.apiUrl, { params: filters }).pipe(catchError(() => of(this.store.getVehicules())));
  }
  getVehiculeById(id) {
    if (environment.useMockFallback) {
      const v = this.store.getVehiculeById(id);
      if (!v)
        throw new Error(`V\xE9hicule #${id} introuvable`);
      return of(v);
    }
    return this.http.get(`${this.apiUrl}/${id}`).pipe(catchError(() => {
      const fallback = this.store.getVehiculeById(id);
      if (fallback)
        return of(fallback);
      throw new Error("V\xE9hicule introuvable");
    }));
  }
  createVehicule(vehicule) {
    if (environment.useMockFallback) {
      return of(this.store.addVehicule(vehicule));
    }
    return this.http.post(this.apiUrl, vehicule).pipe(catchError((err) => {
      return of(this.store.addVehicule(vehicule));
    }));
  }
  updateVehicule(id, vehicule) {
    if (environment.useMockFallback) {
      return of(this.store.updateVehicule(id, vehicule));
    }
    return this.http.put(`${this.apiUrl}/${id}`, vehicule).pipe(catchError(() => of(this.store.updateVehicule(id, vehicule))));
  }
  deleteVehicule(id) {
    if (environment.useMockFallback) {
      this.store.deleteVehicule(id);
      return of(void 0);
    }
    return this.http.delete(`${this.apiUrl}/${id}`).pipe(catchError(() => {
      this.store.deleteVehicule(id);
      return of(void 0);
    }));
  }
  updateStatut(id, statut) {
    if (environment.useMockFallback) {
      return of(this.store.updateVehiculeStatut(id, statut));
    }
    return this.http.patch(`${this.apiUrl}/${id}/statut`, { statut }).pipe(catchError(() => of(this.store.updateVehiculeStatut(id, statut))));
  }
  getVehiculesDisponibles(dateDebut, dateFin) {
    if (environment.useMockFallback) {
      return of(this.store.getVehiculesDisponibles(dateDebut, dateFin));
    }
    return this.http.get(`${this.apiUrl}/disponibles`, {
      params: { dateDebut, dateFin }
    }).pipe(catchError(() => of(this.store.getVehiculesDisponibles(dateDebut, dateFin))));
  }
  static \u0275fac = function VehiculeService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _VehiculeService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _VehiculeService, factory: _VehiculeService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VehiculeService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  VehiculeService
};
//# debugId=0d42090e-ad1e-591e-b948-81846599a9f4
//# sourceMappingURL=chunk-KQFS7ARY.js.map
