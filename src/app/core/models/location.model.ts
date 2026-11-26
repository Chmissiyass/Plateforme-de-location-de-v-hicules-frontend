import { Client } from './client.model';
import { Vehicule } from './vehicule.model';

export type StatutLocation = 'RESERVEE' | 'EN_COURS' | 'TERMINEE' | 'ANNULEE';

export interface Location {
  id: number;
  clientId: number;
  vehiculeId: number;
  dateDebut: string;
  dateFinPrevue: string;
  dateRetourEffectif?: string;
  kmDepart: number;
  kmRetour?: number;
  prixJournalierApplique: number;
  montantTotal: number;
  penalite: number;
  statut: StatutLocation;
  dateCreation: string;
  
  // Enriched details
  client?: Client;
  vehicule?: Vehicule;
}

export interface SimulationRequest {
  clientId: number;
  vehiculeId: number;
  dateDebut: string;
  dateFinPrevue: string;
}

export interface SimulationResult {
  nbJours: number;
  prixJournalier: number;
  prixBase: number;
  categorieClient: string;
  pourcentageRemise: number;
  montantRemise: number;
  montantTotal: number;
}

export interface ReturnRequest {
  kmRetour: number;
  dateRetourEffectif?: string;
}

export interface ReturnResult {
  location: Location;
  kmParcourus: number;
  joursRetard: number;
  penaliteRetard: number;
  montantFinal: number;
}
