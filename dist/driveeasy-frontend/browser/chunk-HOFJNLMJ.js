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

// src/app/core/services/client.service.ts
var ClientService = class _ClientService {
  http = inject(HttpClient);
  store = inject(DataStoreService);
  apiUrl = `${environment.gatewayUrl}/clients`;
  clients = this.store.clients;
  getClients(search) {
    if (environment.useMockFallback) {
      let list = this.store.getClients();
      if (search && search.trim()) {
        const q = search.toLowerCase().trim();
        list = list.filter((c) => c.nom.toLowerCase().includes(q) || c.prenom.toLowerCase().includes(q) || c.cin.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || c.numeroPermis.toLowerCase().includes(q));
      }
      return of(list);
    }
    return this.http.get(this.apiUrl, { params: search ? { q: search } : {} }).pipe(catchError(() => of(this.store.getClients())));
  }
  getClientById(id) {
    if (environment.useMockFallback) {
      const c = this.store.getClientById(id);
      if (!c)
        throw new Error(`Client #${id} introuvable`);
      return of(c);
    }
    return this.http.get(`${this.apiUrl}/${id}`).pipe(catchError(() => {
      const c = this.store.getClientById(id);
      if (c)
        return of(c);
      throw new Error("Client introuvable");
    }));
  }
  createClient(client) {
    if (environment.useMockFallback) {
      return of(this.store.addClient(client));
    }
    return this.http.post(this.apiUrl, client).pipe(catchError(() => of(this.store.addClient(client))));
  }
  updateClient(id, client) {
    if (environment.useMockFallback) {
      return of(this.store.updateClient(id, client));
    }
    return this.http.put(`${this.apiUrl}/${id}`, client).pipe(catchError(() => of(this.store.updateClient(id, client))));
  }
  deleteClient(id) {
    if (environment.useMockFallback) {
      this.store.deleteClient(id);
      return of(void 0);
    }
    return this.http.delete(`${this.apiUrl}/${id}`).pipe(catchError(() => {
      this.store.deleteClient(id);
      return of(void 0);
    }));
  }
  checkEligibility(id) {
    if (environment.useMockFallback) {
      return of(this.store.checkEligibility(id));
    }
    return this.http.get(`${this.apiUrl}/${id}/eligibilite`).pipe(catchError(() => of(this.store.checkEligibility(id))));
  }
  updateCategorie(id, categorie) {
    if (environment.useMockFallback) {
      return of(this.store.updateClientCategorie(id, categorie));
    }
    return this.http.patch(`${this.apiUrl}/${id}/categorie`, { categorie }).pipe(catchError(() => of(this.store.updateClientCategorie(id, categorie))));
  }
  static \u0275fac = function ClientService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ClientService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ClientService, factory: _ClientService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ClientService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  ClientService
};
//# debugId=6dc4f498-48d3-5401-b95f-463a60f0df70
//# sourceMappingURL=chunk-HOFJNLMJ.js.map
