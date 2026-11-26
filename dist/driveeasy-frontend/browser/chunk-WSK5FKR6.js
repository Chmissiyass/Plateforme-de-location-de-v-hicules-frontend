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

// src/app/core/services/location.service.ts
var LocationService = class _LocationService {
  http = inject(HttpClient);
  store = inject(DataStoreService);
  apiUrl = `${environment.gatewayUrl}/locations`;
  locations = this.store.locations;
  enrichedLocations = this.store.enrichedLocations;
  getLocations(filters) {
    if (environment.useMockFallback) {
      let list = this.store.enrichedLocations();
      if (filters) {
        if (filters.statut) {
          list = list.filter((l) => l.statut === filters.statut);
        }
        if (filters.clientId) {
          list = list.filter((l) => l.clientId === filters.clientId);
        }
        if (filters.vehiculeId) {
          list = list.filter((l) => l.vehiculeId === filters.vehiculeId);
        }
      }
      return of(list);
    }
    return this.http.get(this.apiUrl, { params: filters }).pipe(catchError(() => of(this.store.enrichedLocations())));
  }
  getLocationById(id) {
    if (environment.useMockFallback) {
      const loc = this.store.getLocationById(id);
      if (!loc)
        throw new Error(`Location #${id} introuvable`);
      return of(loc);
    }
    return this.http.get(`${this.apiUrl}/${id}`).pipe(catchError(() => {
      const l = this.store.getLocationById(id);
      if (l)
        return of(l);
      throw new Error("Location introuvable");
    }));
  }
  simulatePrice(req) {
    if (environment.useMockFallback) {
      return of(this.store.simulatePrice(req));
    }
    return this.http.post(`${this.apiUrl}/simulation`, req).pipe(catchError(() => of(this.store.simulatePrice(req))));
  }
  createLocation(data) {
    if (environment.useMockFallback) {
      return of(this.store.createLocation(data));
    }
    return this.http.post(this.apiUrl, data).pipe(catchError(() => of(this.store.createLocation(data))));
  }
  startRental(id) {
    if (environment.useMockFallback) {
      return of(this.store.startLocation(id));
    }
    return this.http.patch(`${this.apiUrl}/${id}/depart`, {}).pipe(catchError(() => of(this.store.startLocation(id))));
  }
  returnRental(id, req) {
    if (environment.useMockFallback) {
      return of(this.store.returnVehicle(id, req));
    }
    return this.http.patch(`${this.apiUrl}/${id}/retour`, req).pipe(catchError(() => of(this.store.returnVehicle(id, req))));
  }
  cancelRental(id) {
    if (environment.useMockFallback) {
      return of(this.store.cancelLocation(id));
    }
    return this.http.patch(`${this.apiUrl}/${id}/annulation`, {}).pipe(catchError(() => of(this.store.cancelLocation(id))));
  }
  static \u0275fac = function LocationService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LocationService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _LocationService, factory: _LocationService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LocationService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  LocationService
};
//# debugId=f35e230f-e4b5-52f3-b802-40338d0e18ed
//# sourceMappingURL=chunk-WSK5FKR6.js.map
