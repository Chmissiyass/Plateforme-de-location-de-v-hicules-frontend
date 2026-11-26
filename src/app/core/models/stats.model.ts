import { Location } from './location.model';
import { Vehicule } from './vehicule.model';

export interface DashboardStats {
  vehiculesDisponibles: number;
  vehiculesLoues: number;
  vehiculesMaintenance: number;
  totalVehicules: number;
  tauxOccupation: number;
  chiffreAffairesMois: number;
  chiffreAffairesTotal: number;
  locationsEnCours: number;
  totalClients: number;
  topVehicules: {
    vehicule: Vehicule;
    nbLocations: number;
    chiffreAffaires: number;
  }[];
  monthlyRevenue: {
    mois: string;
    ca: number;
    locations: number;
  }[];
  locationsRecentes: Location[];
}
