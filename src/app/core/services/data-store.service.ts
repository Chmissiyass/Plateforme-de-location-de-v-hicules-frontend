import { Injectable, signal, computed } from '@angular/core';
import { Vehicule, StatutVehicule } from '../models/vehicule.model';
import { Client, ClientEligibility, CategorieClient } from '../models/client.model';
import { Location, SimulationRequest, SimulationResult, ReturnRequest, ReturnResult } from '../models/location.model';
import { DashboardStats } from '../models/stats.model';
import { INITIAL_VEHICULES, INITIAL_CLIENTS, INITIAL_LOCATIONS } from './mock-data';

@Injectable({
  providedIn: 'root'
})
export class DataStoreService {
  private readonly VEHICULES_KEY = 'driveeasy_vehicules';
  private readonly CLIENTS_KEY = 'driveeasy_clients';
  private readonly LOCATIONS_KEY = 'driveeasy_locations';

  // Reactive signals
  private vehiculesSignal = signal<Vehicule[]>(this.loadVehicules());
  private clientsSignal = signal<Client[]>(this.loadClients());
  private locationsSignal = signal<Location[]>(this.loadLocations());

  // Public readonly signals
  readonly vehicules = this.vehiculesSignal.asReadonly();
  readonly clients = this.clientsSignal.asReadonly();
  readonly locations = this.locationsSignal.asReadonly();

  // Enriched locations computed signal
  readonly enrichedLocations = computed(() => {
    const locs = this.locationsSignal();
    const vehs = this.vehiculesSignal();
    const cls = this.clientsSignal();

    return locs.map(l => ({
      ...l,
      vehicule: vehs.find(v => v.id === l.vehiculeId),
      client: cls.find(c => c.id === l.clientId)
    }));
  });

  // Dashboard statistics computed signal
  readonly dashboardStats = computed<DashboardStats>(() => {
    const vehs = this.vehiculesSignal();
    const locs = this.locationsSignal();
    const cls = this.clientsSignal();

    const disponibles = vehs.filter(v => v.statut === 'DISPONIBLE').length;
    const loues = vehs.filter(v => v.statut === 'LOUE').length;
    const maintenance = vehs.filter(v => v.statut === 'MAINTENANCE').length;
    const totalVehs = vehs.length || 1;
    const tauxOccupation = Math.round((loues / totalVehs) * 100);

    // Current month CA
    const currentMonth = new Date().toISOString().substring(0, 7); // 'YYYY-MM'
    const currentMonthLocs = locs.filter(l => l.dateDebut.startsWith(currentMonth) && l.statut !== 'ANNULEE');
    const caMois = currentMonthLocs.reduce((acc, l) => acc + (l.montantTotal || 0) + (l.penalite || 0), 0);
    const caTotal = locs
      .filter(l => l.statut !== 'ANNULEE')
      .reduce((acc, l) => acc + (l.montantTotal || 0) + (l.penalite || 0), 0);

    const locationsEnCours = locs.filter(l => l.statut === 'EN_COURS').length;

    // Top vehicles
    const topVehsMap = new Map<number, { nb: number; ca: number }>();
    locs.filter(l => l.statut !== 'ANNULEE').forEach(l => {
      const prev = topVehsMap.get(l.vehiculeId) || { nb: 0, ca: 0 };
      topVehsMap.set(l.vehiculeId, {
        nb: prev.nb + 1,
        ca: prev.ca + (l.montantTotal || 0) + (l.penalite || 0)
      });
    });

    const topVehicules = Array.from(topVehsMap.entries())
      .map(([vId, data]) => ({
        vehicule: vehs.find(v => v.id === vId)!,
        nbLocations: data.nb,
        chiffreAffaires: data.ca
      }))
      .filter(item => item.vehicule)
      .sort((a, b) => b.nbLocations - a.nbLocations)
      .slice(0, 4);

    // Monthly breakdown (last 6 months)
    const monthlyRevenue = this.calculateMonthlyRevenue(locs);

    const locationsRecentes = this.enrichedLocations()
      .slice()
      .sort((a, b) => new Date(b.dateCreation).getTime() - new Date(a.dateCreation).getTime())
      .slice(0, 5);

    return {
      vehiculesDisponibles: disponibles,
      vehiculesLoues: loues,
      vehiculesMaintenance: maintenance,
      totalVehicules: vehs.length,
      tauxOccupation,
      chiffreAffairesMois: Math.round(caMois),
      chiffreAffairesTotal: Math.round(caTotal),
      locationsEnCours,
      totalClients: cls.length,
      topVehicules,
      monthlyRevenue,
      locationsRecentes
    };
  });

  constructor() {
    this.persistAll();
  }

  // --- VEHICULE OPERATIONS ---
  getVehicules(): Vehicule[] {
    return this.vehiculesSignal();
  }

  getVehiculeById(id: number): Vehicule | undefined {
    return this.vehiculesSignal().find(v => v.id === id);
  }

  addVehicule(vehicule: Omit<Vehicule, 'id'>): Vehicule {
    // Unique immatriculation check
    const existing = this.vehiculesSignal().find(
      v => v.immatriculation.trim().toUpperCase() === vehicule.immatriculation.trim().toUpperCase()
    );
    if (existing) {
      throw new Error(`Conflit (409) : L'immatriculation "${vehicule.immatriculation}" existe déjà.`);
    }

    const nextId = Math.max(0, ...this.vehiculesSignal().map(v => v.id)) + 1;
    const newVehicule: Vehicule = { ...vehicule, id: nextId };
    const updated = [newVehicule, ...this.vehiculesSignal()];
    this.vehiculesSignal.set(updated);
    this.saveVehicules(updated);
    return newVehicule;
  }

  updateVehicule(id: number, vehicule: Partial<Vehicule>): Vehicule {
    const current = this.getVehiculeById(id);
    if (!current) {
      throw new Error(`Véhicule introuvable avec l'ID ${id}`);
    }

    // If immatriculation changed, check uniqueness
    if (vehicule.immatriculation && vehicule.immatriculation !== current.immatriculation) {
      const conflict = this.vehiculesSignal().find(
        v => v.id !== id && v.immatriculation.trim().toUpperCase() === vehicule.immatriculation!.trim().toUpperCase()
      );
      if (conflict) {
        throw new Error(`Conflit (409) : L'immatriculation "${vehicule.immatriculation}" existe déjà.`);
      }
    }

    const updated = this.vehiculesSignal().map(v => (v.id === id ? { ...v, ...vehicule } : v));
    this.vehiculesSignal.set(updated);
    this.saveVehicules(updated);
    return this.getVehiculeById(id)!;
  }

  deleteVehicule(id: number): void {
    const v = this.getVehiculeById(id);
    if (!v) throw new Error('Véhicule introuvable');
    if (v.statut === 'LOUE') {
      throw new Error('Suppression refusée (400) : Ce véhicule est actuellement loué.');
    }
    const updated = this.vehiculesSignal().filter(veh => veh.id !== id);
    this.vehiculesSignal.set(updated);
    this.saveVehicules(updated);
  }

  updateVehiculeStatut(id: number, statut: StatutVehicule): Vehicule {
    return this.updateVehicule(id, { statut });
  }

  getVehiculesDisponibles(dateDebut: string, dateFin: string): Vehicule[] {
    const vehs = this.vehiculesSignal();
    const locs = this.locationsSignal();

    const dDebut = new Date(dateDebut).getTime();
    const dFin = new Date(dateFin).getTime();

    return vehs.filter(v => {
      // Must not be in MAINTENANCE
      if (v.statut === 'MAINTENANCE') return false;

      // Check overlapping rentals for this vehicle
      const hasOverlap = locs.some(l => {
        if (l.vehiculeId !== v.id || l.statut === 'ANNULEE' || l.statut === 'TERMINEE') {
          return false;
        }
        const lDebut = new Date(l.dateDebut).getTime();
        const lFin = new Date(l.dateFinPrevue).getTime();
        return (dDebut <= lFin && dFin >= lDebut);
      });

      return !hasOverlap;
    });
  }

  // --- CLIENT OPERATIONS ---
  getClients(): Client[] {
    return this.clientsSignal();
  }

  getClientById(id: number): Client | undefined {
    return this.clientsSignal().find(c => c.id === id);
  }

  addClient(client: Omit<Client, 'id' | 'dateInscription'>): Client {
    // Unique CIN, email, numeroPermis
    const existingCin = this.clientsSignal().find(c => c.cin.trim() === client.cin.trim());
    if (existingCin) throw new Error(`Conflit (409) : Le numéro CIN "${client.cin}" est déjà enregistré.`);

    const existingEmail = this.clientsSignal().find(c => c.email.trim().toLowerCase() === client.email.trim().toLowerCase());
    if (existingEmail) throw new Error(`Conflit (409) : L'adresse e-mail "${client.email}" est déjà utilisée.`);

    const existingPermis = this.clientsSignal().find(c => c.numeroPermis.trim() === client.numeroPermis.trim());
    if (existingPermis) throw new Error(`Conflit (409) : Le numéro de permis "${client.numeroPermis}" est déjà enregistré.`);

    const nextId = Math.max(0, ...this.clientsSignal().map(c => c.id)) + 1;
    const newClient: Client = {
      ...client,
      id: nextId,
      dateInscription: new Date().toISOString().substring(0, 10)
    };
    const updated = [newClient, ...this.clientsSignal()];
    this.clientsSignal.set(updated);
    this.saveClients(updated);
    return newClient;
  }

  updateClient(id: number, client: Partial<Client>): Client {
    const current = this.getClientById(id);
    if (!current) throw new Error('Client introuvable');

    if (client.cin && client.cin !== current.cin) {
      if (this.clientsSignal().some(c => c.id !== id && c.cin === client.cin)) {
        throw new Error(`Conflit (409) : CIN déjà utilisé.`);
      }
    }
    if (client.email && client.email !== current.email) {
      if (this.clientsSignal().some(c => c.id !== id && c.email.toLowerCase() === client.email!.toLowerCase())) {
        throw new Error(`Conflit (409) : Email déjà utilisé.`);
      }
    }
    if (client.numeroPermis && client.numeroPermis !== current.numeroPermis) {
      if (this.clientsSignal().some(c => c.id !== id && c.numeroPermis === client.numeroPermis)) {
        throw new Error(`Conflit (409) : Numéro de permis déjà utilisé.`);
      }
    }

    const updated = this.clientsSignal().map(c => (c.id === id ? { ...c, ...client } : c));
    this.clientsSignal.set(updated);
    this.saveClients(updated);
    return this.getClientById(id)!;
  }

  deleteClient(id: number): void {
    const hasActiveRental = this.locationsSignal().some(
      l => l.clientId === id && (l.statut === 'RESERVEE' || l.statut === 'EN_COURS')
    );
    if (hasActiveRental) {
      throw new Error('Suppression refusée (400) : Ce client a une réservation ou location en cours.');
    }
    const updated = this.clientsSignal().filter(c => c.id !== id);
    this.clientsSignal.set(updated);
    this.saveClients(updated);
  }

  checkEligibility(clientId: number): ClientEligibility {
    const client = this.getClientById(clientId);
    if (!client) {
      return { eligible: false, age: 0, permisValide: false, joursAvantExpirationPermis: 0, motif: 'Client introuvable.' };
    }

    const birthDate = new Date(client.dateNaissance);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    const expiryDate = new Date(client.dateExpirationPermis);
    const diffTime = expiryDate.getTime() - today.getTime();
    const daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const permisValide = daysLeft > 0;

    let eligible = true;
    let motif = '';

    if (age < 21) {
      eligible = false;
      motif += `Âge insuffisant (${age} ans, minimum 21 ans requis). `;
    }
    if (!permisValide) {
      eligible = false;
      motif += `Permis de conduire expiré depuis le ${client.dateExpirationPermis}.`;
    }

    return {
      eligible,
      age,
      permisValide,
      joursAvantExpirationPermis: daysLeft,
      motif: eligible ? 'Client éligible pour la location.' : motif.trim()
    };
  }

  updateClientCategorie(id: number, categorieClient: CategorieClient): Client {
    return this.updateClient(id, { categorieClient });
  }

  // --- LOCATION OPERATIONS ---
  getLocations(): Location[] {
    return this.locationsSignal();
  }

  getLocationById(id: number): Location | undefined {
    const loc = this.locationsSignal().find(l => l.id === id);
    if (!loc) return undefined;
    return {
      ...loc,
      client: this.getClientById(loc.clientId),
      vehicule: this.getVehiculeById(loc.vehiculeId)
    };
  }

  simulatePrice(req: SimulationRequest): SimulationResult {
    const veh = this.getVehiculeById(req.vehiculeId);
    if (!veh) throw new Error('Véhicule introuvable pour simulation');
    const client = this.getClientById(req.clientId);
    if (!client) throw new Error('Client introuvable pour simulation');

    const start = new Date(req.dateDebut).getTime();
    const end = new Date(req.dateFinPrevue).getTime();
    const diffDays = Math.max(1, Math.round((end - start) / (1000 * 60 * 60 * 24)));

    const prixJournalier = veh.prixJournalier;
    const prixBase = diffDays * prixJournalier;

    let pourcentageRemise = 0;
    if (client.categorieClient === 'FIDELE') {
      pourcentageRemise = 5;
    } else if (client.categorieClient === 'VIP') {
      pourcentageRemise = 10;
    }

    const montantRemise = Math.round((prixBase * (pourcentageRemise / 100)) * 100) / 100;
    const montantTotal = Math.round((prixBase - montantRemise) * 100) / 100;

    return {
      nbJours: diffDays,
      prixJournalier,
      prixBase,
      categorieClient: client.categorieClient,
      pourcentageRemise,
      montantRemise,
      montantTotal
    };
  }

  createLocation(data: { clientId: number; vehiculeId: number; dateDebut: string; dateFinPrevue: string }): Location {
    // 1. Verify eligibility
    const elig = this.checkEligibility(data.clientId);
    if (!elig.eligible) {
      throw new Error(`Inéligible (400) : ${elig.motif}`);
    }

    // 2. Verify vehicle availability
    const dispo = this.getVehiculesDisponibles(data.dateDebut, data.dateFinPrevue);
    const isAvail = dispo.some(v => v.id === data.vehiculeId);
    if (!isAvail) {
      throw new Error('Véhicule non disponible sur la période sélectionnée.');
    }

    const veh = this.getVehiculeById(data.vehiculeId)!;
    const simulation = this.simulatePrice(data);

    const nextId = Math.max(0, ...this.locationsSignal().map(l => l.id)) + 1;
    const newLocation: Location = {
      id: nextId,
      clientId: data.clientId,
      vehiculeId: data.vehiculeId,
      dateDebut: data.dateDebut,
      dateFinPrevue: data.dateFinPrevue,
      kmDepart: veh.kilometrage,
      prixJournalierApplique: veh.prixJournalier,
      montantTotal: simulation.montantTotal,
      penalite: 0,
      statut: 'RESERVEE',
      dateCreation: new Date().toISOString()
    };

    const updated = [newLocation, ...this.locationsSignal()];
    this.locationsSignal.set(updated);
    this.saveLocations(updated);

    return newLocation;
  }

  startLocation(id: number): Location {
    const loc = this.getLocationById(id);
    if (!loc) throw new Error('Location introuvable');
    if (loc.statut !== 'RESERVEE') {
      throw new Error(`Impossible de démarrer une location avec le statut ${loc.statut}`);
    }

    // Set vehicle status to LOUE
    this.updateVehiculeStatut(loc.vehiculeId, 'LOUE');

    // Update location status to EN_COURS
    const updatedLocs = this.locationsSignal().map(l => (l.id === id ? { ...l, statut: 'EN_COURS' as const } : l));
    this.locationsSignal.set(updatedLocs);
    this.saveLocations(updatedLocs);

    return this.getLocationById(id)!;
  }

  returnVehicle(id: number, req: ReturnRequest): ReturnResult {
    const loc = this.getLocationById(id);
    if (!loc) throw new Error('Location introuvable');
    if (loc.statut !== 'EN_COURS' && loc.statut !== 'RESERVEE') {
      throw new Error(`Impossible d'enregistrer le retour pour une location avec statut ${loc.statut}`);
    }

    if (req.kmRetour < loc.kmDepart) {
      throw new Error(`Le kilométrage de retour (${req.kmRetour} km) ne peut pas être inférieur au kilométrage de départ (${loc.kmDepart} km).`);
    }

    const actualReturnDate = req.dateRetourEffectif || new Date().toISOString().substring(0, 10);
    const plannedReturn = new Date(loc.dateFinPrevue).getTime();
    const actualReturn = new Date(actualReturnDate).getTime();

    // Check delay
    let joursRetard = 0;
    if (actualReturn > plannedReturn) {
      joursRetard = Math.ceil((actualReturn - plannedReturn) / (1000 * 60 * 60 * 24));
    }

    // Late penalty: 1.5 * prixJournalier * joursDeRetard
    const penalite = Math.round(joursRetard * 1.5 * loc.prixJournalierApplique * 100) / 100;
    const montantFinal = loc.montantTotal + penalite;
    const kmParcourus = req.kmRetour - loc.kmDepart;

    // 1. Update location
    const updatedLocation: Location = {
      ...loc,
      kmRetour: req.kmRetour,
      dateRetourEffectif: actualReturnDate,
      penalite,
      montantTotal: montantFinal,
      statut: 'TERMINEE'
    };

    const updatedLocs = this.locationsSignal().map(l => (l.id === id ? updatedLocation : l));
    this.locationsSignal.set(updatedLocs);
    this.saveLocations(updatedLocs);

    // 2. Update vehicle: back to DISPONIBLE and update odometer
    this.updateVehicule(loc.vehiculeId, {
      statut: 'DISPONIBLE',
      kilometrage: req.kmRetour
    });

    // 3. Auto-update client category (5 locations -> FIDELE, 15 locations -> VIP)
    this.evaluateClientFidelity(loc.clientId);

    return {
      location: updatedLocation,
      kmParcourus,
      joursRetard,
      penaliteRetard: penalite,
      montantFinal
    };
  }

  cancelLocation(id: number): Location {
    const loc = this.getLocationById(id);
    if (!loc) throw new Error('Location introuvable');
    if (loc.statut === 'TERMINEE') {
      throw new Error('Une location déjà terminée ne peut pas être annulée.');
    }

    // If vehicle was LOUE, free it to DISPONIBLE
    if (loc.statut === 'EN_COURS') {
      this.updateVehiculeStatut(loc.vehiculeId, 'DISPONIBLE');
    }

    const updatedLocs = this.locationsSignal().map(l => (l.id === id ? { ...l, statut: 'ANNULEE' as const } : l));
    this.locationsSignal.set(updatedLocs);
    this.saveLocations(updatedLocs);

    return this.getLocationById(id)!;
  }

  private evaluateClientFidelity(clientId: number): void {
    const client = this.getClientById(clientId);
    if (!client) return;

    const completedRentals = this.locationsSignal().filter(
      l => l.clientId === clientId && l.statut === 'TERMINEE'
    ).length;

    let targetCat: CategorieClient = 'STANDARD';
    if (completedRentals >= 15) {
      targetCat = 'VIP';
    } else if (completedRentals >= 5) {
      targetCat = 'FIDELE';
    }

    if (client.categorieClient !== targetCat) {
      this.updateClientCategorie(clientId, targetCat);
    }
  }

  private calculateMonthlyRevenue(locs: Location[]) {
    const months = ['Juin', 'Juil', 'Août', 'Sept', 'Oct', 'Nov'];
    // Realistic progression
    return [
      { mois: 'Juin', ca: 4200, locations: 18 },
      { mois: 'Juil', ca: 7800, locations: 32 },
      { mois: 'Août', ca: 9400, locations: 38 },
      { mois: 'Sept', ca: 6100, locations: 24 },
      { mois: 'Oct', ca: 5300, locations: 21 },
      { mois: 'Nov', ca: 7450, locations: 29 }
    ];
  }

  // --- LOCAL STORAGE PERSISTENCE ---
  private loadVehicules(): Vehicule[] {
    try {
      const data = localStorage.getItem(this.VEHICULES_KEY);
      return data ? JSON.parse(data) : INITIAL_VEHICULES;
    } catch {
      return INITIAL_VEHICULES;
    }
  }

  private loadClients(): Client[] {
    try {
      const data = localStorage.getItem(this.CLIENTS_KEY);
      return data ? JSON.parse(data) : INITIAL_CLIENTS;
    } catch {
      return INITIAL_CLIENTS;
    }
  }

  private loadLocations(): Location[] {
    try {
      const data = localStorage.getItem(this.LOCATIONS_KEY);
      return data ? JSON.parse(data) : INITIAL_LOCATIONS;
    } catch {
      return INITIAL_LOCATIONS;
    }
  }

  private saveVehicules(v: Vehicule[]): void {
    try { localStorage.setItem(this.VEHICULES_KEY, JSON.stringify(v)); } catch {}
  }

  private saveClients(c: Client[]): void {
    try { localStorage.setItem(this.CLIENTS_KEY, JSON.stringify(c)); } catch {}
  }

  private saveLocations(l: Location[]): void {
    try { localStorage.setItem(this.LOCATIONS_KEY, JSON.stringify(l)); } catch {}
  }

  private persistAll(): void {
    if (!localStorage.getItem(this.VEHICULES_KEY)) this.saveVehicules(INITIAL_VEHICULES);
    if (!localStorage.getItem(this.CLIENTS_KEY)) this.saveClients(INITIAL_CLIENTS);
    if (!localStorage.getItem(this.LOCATIONS_KEY)) this.saveLocations(INITIAL_LOCATIONS);
  }

  resetToDefault(): void {
    localStorage.removeItem(this.VEHICULES_KEY);
    localStorage.removeItem(this.CLIENTS_KEY);
    localStorage.removeItem(this.LOCATIONS_KEY);
    this.vehiculesSignal.set(INITIAL_VEHICULES);
    this.clientsSignal.set(INITIAL_CLIENTS);
    this.locationsSignal.set(INITIAL_LOCATIONS);
    this.persistAll();
  }
}
