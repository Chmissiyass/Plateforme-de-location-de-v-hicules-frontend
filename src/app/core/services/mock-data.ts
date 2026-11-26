import { Vehicule } from '../models/vehicule.model';
import { Client } from '../models/client.model';
import { Location } from '../models/location.model';

export const INITIAL_VEHICULES: Vehicule[] = [
  {
    id: 1,
    immatriculation: '215-TUN-1042',
    marque: 'Peugeot',
    modele: '208 GT',
    annee: 2023,
    couleur: 'Bleu Vertigo',
    carburant: 'ESSENCE',
    boite: 'MANUELLE',
    nbPlaces: 5,
    kilometrage: 18500,
    prixJournalier: 85,
    statut: 'DISPONIBLE',
    imageUrl: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    immatriculation: '220-TUN-4501',
    marque: 'Volkswagen',
    modele: 'Golf 8 R-Line',
    annee: 2024,
    couleur: 'Gris Dauphin',
    carburant: 'DIESEL',
    boite: 'AUTOMATIQUE',
    nbPlaces: 5,
    kilometrage: 12400,
    prixJournalier: 130,
    statut: 'LOUE',
    imageUrl: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    immatriculation: '210-TUN-8832',
    marque: 'Renault',
    modele: 'Clio V',
    annee: 2022,
    couleur: 'Rouge Flamme',
    carburant: 'ESSENCE',
    boite: 'MANUELLE',
    nbPlaces: 5,
    kilometrage: 42000,
    prixJournalier: 70,
    statut: 'DISPONIBLE',
    imageUrl: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 4,
    immatriculation: '225-TUN-9011',
    marque: 'Toyota',
    modele: 'RAV4 Hybrid',
    annee: 2024,
    couleur: 'Blanc Nacré',
    carburant: 'HYBRIDE',
    boite: 'AUTOMATIQUE',
    nbPlaces: 5,
    kilometrage: 8900,
    prixJournalier: 160,
    statut: 'DISPONIBLE',
    imageUrl: 'https://images.unsplash.com/photo-1581540222194-0def2dda95b8?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 5,
    immatriculation: '218-TUN-3321',
    marque: 'Hyundai',
    modele: 'Tucson N-Line',
    annee: 2023,
    couleur: 'Noir Intense',
    carburant: 'DIESEL',
    boite: 'AUTOMATIQUE',
    nbPlaces: 5,
    kilometrage: 27500,
    prixJournalier: 145,
    statut: 'MAINTENANCE',
    imageUrl: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 6,
    immatriculation: '230-TUN-1289',
    marque: 'Tesla',
    modele: 'Model 3 Long Range',
    annee: 2024,
    couleur: 'Bleu Outremer',
    carburant: 'ELECTRIQUE',
    boite: 'AUTOMATIQUE',
    nbPlaces: 5,
    kilometrage: 6200,
    prixJournalier: 210,
    statut: 'LOUE',
    imageUrl: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 7,
    immatriculation: '212-TUN-5567',
    marque: 'Mercedes-Benz',
    modele: 'Classe A 200',
    annee: 2023,
    couleur: 'Argent Polaire',
    carburant: 'ESSENCE',
    boite: 'AUTOMATIQUE',
    nbPlaces: 5,
    kilometrage: 19800,
    prixJournalier: 175,
    statut: 'DISPONIBLE',
    imageUrl: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 8,
    immatriculation: '219-TUN-7744',
    marque: 'Dacia',
    modele: 'Duster Prestige',
    annee: 2022,
    couleur: 'Orange Arizona',
    carburant: 'DIESEL',
    boite: 'MANUELLE',
    nbPlaces: 5,
    kilometrage: 51200,
    prixJournalier: 80,
    statut: 'DISPONIBLE',
    imageUrl: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=800&q=80'
  }
];

export const INITIAL_CLIENTS: Client[] = [
  {
    id: 1,
    cin: '09876543',
    nom: 'Ben Salah',
    prenom: 'Amine',
    dateNaissance: '1995-04-12',
    email: 'amine.bensalah@email.tn',
    telephone: '+216 98 123 456',
    adresse: '14 Rue Habib Bourguiba, Tunis',
    numeroPermis: 'TN-95-10482',
    dateExpirationPermis: '2028-06-30',
    categorieClient: 'VIP',
    dateInscription: '2023-01-15'
  },
  {
    id: 2,
    cin: '11223344',
    nom: 'Mansour',
    prenom: 'Sarra',
    dateNaissance: '1999-09-24',
    email: 'sarra.mansour@gmail.com',
    telephone: '+216 22 987 654',
    adresse: '8 Avenue de la Liberté, Ariana',
    numeroPermis: 'TN-18-99431',
    dateExpirationPermis: '2027-11-15',
    categorieClient: 'FIDELE',
    dateInscription: '2023-08-10'
  },
  {
    id: 3,
    cin: '07654321',
    nom: 'Trabelsi',
    prenom: 'Youssef',
    dateNaissance: '1990-12-05',
    email: 'youssef.trabelsi@yahoo.fr',
    telephone: '+216 55 432 109',
    adresse: '22 Rue des Orangers, La Marsa',
    numeroPermis: 'TN-08-54120',
    dateExpirationPermis: '2029-03-20',
    categorieClient: 'STANDARD',
    dateInscription: '2024-02-01'
  },
  {
    id: 4,
    cin: '14567890',
    nom: 'Gharbi',
    prenom: 'Ines',
    dateNaissance: '2001-03-18',
    email: 'ines.gharbi@outlook.com',
    telephone: '+216 24 556 778',
    adresse: '45 Rue de Sousse, Sfax',
    numeroPermis: 'TN-20-88419',
    dateExpirationPermis: '2025-01-10', // Expiring soon / expired alert test
    categorieClient: 'STANDARD',
    dateInscription: '2024-05-12'
  },
  {
    id: 5,
    cin: '15890123',
    nom: 'Dridi',
    prenom: 'Mohamed',
    dateNaissance: '2006-08-14', // Under 21 test case!
    email: 'm.dridi@student.tn',
    telephone: '+216 93 112 233',
    adresse: '3 Cité Ennasr, Bizerte',
    numeroPermis: 'TN-24-11002',
    dateExpirationPermis: '2030-01-01',
    categorieClient: 'STANDARD',
    dateInscription: '2024-10-01'
  }
];

export const INITIAL_LOCATIONS: Location[] = [
  {
    id: 1,
    clientId: 1,
    vehiculeId: 2,
    dateDebut: '2026-11-20',
    dateFinPrevue: '2026-11-26',
    kmDepart: 12400,
    prixJournalierApplique: 130,
    montantTotal: 702, // 6 days * 130 = 780 - 10% VIP = 702
    penalite: 0,
    statut: 'EN_COURS',
    dateCreation: '2026-11-19T10:30:00'
  },
  {
    id: 2,
    clientId: 2,
    vehiculeId: 6,
    dateDebut: '2026-11-22',
    dateFinPrevue: '2026-11-25',
    kmDepart: 6200,
    prixJournalierApplique: 210,
    montantTotal: 598.5, // 3 days * 210 = 630 - 5% FIDELE = 598.5
    penalite: 0,
    statut: 'EN_COURS',
    dateCreation: '2026-11-21T14:15:00'
  },
  {
    id: 3,
    clientId: 3,
    vehiculeId: 1,
    dateDebut: '2026-11-28',
    dateFinPrevue: '2026-12-02',
    kmDepart: 18500,
    prixJournalierApplique: 85,
    montantTotal: 340, // 4 days * 85 = 340 (Standard: 0% discount)
    penalite: 0,
    statut: 'RESERVEE',
    dateCreation: '2026-11-23T09:00:00'
  },
  {
    id: 4,
    clientId: 1,
    vehiculeId: 4,
    dateDebut: '2026-11-05',
    dateFinPrevue: '2026-11-10',
    dateRetourEffectif: '2026-11-10',
    kmDepart: 8100,
    kmRetour: 8900,
    prixJournalierApplique: 160,
    montantTotal: 720, // 5 days * 160 = 800 - 10% VIP = 720
    penalite: 0,
    statut: 'TERMINEE',
    dateCreation: '2026-11-04T16:20:00'
  },
  {
    id: 5,
    clientId: 2,
    vehiculeId: 3,
    dateDebut: '2026-11-12',
    dateFinPrevue: '2026-11-15',
    dateRetourEffectif: '2026-11-16', // 1 day late penalty!
    kmDepart: 41200,
    kmRetour: 41850,
    prixJournalierApplique: 70,
    montantTotal: 304.5, // (3 * 70 * 0.95) + (1.5 * 70 penalty = 105) = 199.5 + 105 = 304.5
    penalite: 105,
    statut: 'TERMINEE',
    dateCreation: '2026-11-11T11:00:00'
  }
];
