# DriveEasy — Frontend Angular 22 (Application Agence)

Bienvenue sur le dépôt officiel du **Frontend DriveEasy**, développé dans le cadre du projet académique de **Licence en Informatique et Multimédia (LIM3 B/C - SESAME)** pour le module *Développement d'applications web et multimédia (J2EE, Spring Boot, Angular)* sous la direction de **M. Karim Ben Romdhane**.

---

## 1. Présentation du Projet

**DriveEasy** est une plateforme moderne de location de véhicules courte et moyenne durée. L'application frontend est conçue pour les **agents d'agence** afin de gérer :
- Le parc automobile et son état en temps réel
- Les clients et le contrôle d'éligibilité légale (âge ≥ 21 ans, permis valide)
- Le cycle de vie complet des contrats de location (Réservation, Départ, Clôture/Retour, Annulation)
- La tarification dynamique (remise fidélité, pénalités de retard)
- Le tableau de bord statistique et le chiffre d'affaires

L'application consomme l'API REST exposée par la passerelle unique **Spring Cloud Gateway (port 8080)** conformément aux exigences de l'architecture microservices.

---

## 2. Technologies & Architecture

- **Framework :** Angular 22 (Architecture 100% *Standalone Components* & *Signals*)
- **Design System :** Angular Material 22 & SCSS moderne (thème Azure-Blue)
- **Visualisations & Graphiques :** Chart.js (Doughnut de répartition du parc, Bar chart d'évolution du CA)
- **Typage & Rigueur :** TypeScript strict, Reactive Forms avec validateurs personnalisés
- **Résilience & Mode Démonstration :** Service de persistence réactif et local (`DataStoreService`) permettant de tester l'intégralité des flux même sans le backend Spring Boot démarré, ou connecté en direct sur `http://localhost:8080/api`.

---

## 3. Écrans & Fonctionnalités Réalisés (Section 6 du Cahier des Charges)

| Écran | Route | Fonctionnalités & Règles Métier |
| :--- | :--- | :--- |
| **Tableau de bord** | `/dashboard` | KPIs en direct (disponibles, loués, maintenance, taux d'occupation, CA mensuel, locations en cours), graphiques interactifs Chart.js, véhicules les plus loués et dernières réservations. |
| **Catalogue des véhicules** | `/vehicules` | Grille de cartes avec photos, filtres combinés (carburant, statut, prix max, recherche), tri (prix, marque, année), pagination, changement rapide de statut et suppression sécurisée. |
| **Formulaire véhicule** | `/vehicules/new`<br>`/vehicules/:id/edit` | Formulaire réactif avec validations strictes : unicité de l'immatriculation (règle 409), année ≤ année courante, prix journalier > 0, prévisualisation en direct de la photo. |
| **Liste des clients** | `/clients` | Tableau paginé, recherche multi-critères (nom, CIN, email), badges de fidélité (**STANDARD**, **FIDELE -5%**, **VIP -10%**), alertes visuelles de permis expiré. |
| **Fiche client** | `/clients/:id` | Informations complètes, diagnostic d'éligibilité en temps réel (âge ≥ 21 ans, validité permis), historique exhaustif des locations et bouton de réservation direct. |
| **Nouvelle location** | `/locations/new` | **Assistant en 5 étapes (Stepper)** :<br>1. Sélection client avec blocage si inéligible<br>2. Période (dates cohérentes, calcul du nombre de jours)<br>3. Sélection parmi les véhicules disponibles sur la période (exclusion maintenance et réservations chevauchantes)<br>4. Simulation du prix (application automatique de la remise fidélité)<br>5. Confirmation et création de la réservation. |
| **Liste des locations** | `/locations` | Suivi du cycle de vie des contrats, filtrage par statut (`RESERVEE`, `EN_COURS`, `TERMINEE`, `ANNULEE`), actions directes : **Départ** (véhicule passe à LOUE), **Retour**, **Annulation**. |
| **Retour de véhicule** | `/locations/:id/retour` | Saisie du kilométrage de retour (`kmRetour ≥ kmDepart`), calcul automatique de la distance parcourue, calcul des pénalités de retard (`1,5 × prix journalier / jour`), récapitulatif final et **facture/reçu imprimable** (`window.print()`). |

---

## 4. Prérequis

- **Node.js :** Version 20+ ou 22+ (testé avec Node v24/v26)
- **NPM :** Version 10+
- **Navigateur moderne :** Chrome, Firefox, Edge, Safari

---

## 5. Installation et Lancement Pas à Pas

### Étape 1 : Cloner le dépôt et se placer dans le projet
```bash
git clone https://github.com/votre-compte/driveeasy-frontend.git
cd driveeasy-frontend
```

### Étape 2 : Installer les dépendances
```bash
npm install
```

### Étape 3 : Démarrer le serveur de développement Angular
```bash
npm start
# ou
npx ng serve --port 4200
```

### Étape 4 : Ouvrir l'application
Accédez à l'application dans votre navigateur :
👉 **[http://localhost:4200](http://localhost:4200)**

---

## 6. Ports et Intégration Microservices

| Service | Port | Endpoint Consommé |
| :--- | :--- | :--- |
| **Frontend Angular 22** | `4200` | Interface utilisateur |
| **Spring Cloud Gateway** | `8080` | Point d'entrée unique (`/api/**`) |
| **vehicule-service** | `8081` | `/api/vehicules/**` |
| **client-service** | `8082` | `/api/clients/**` |
| **location-service** | `8083` | `/api/locations/**` |
| **Service Registry (Eureka)** | `8761` | Annuaire des microservices |
| **Monitoring (Zipkin)** | `9411` | Traçage distribué |

> **Astuce Démonstration :** Le bouton rouge *"Réinitialiser démo"* dans la barre de navigation supérieure permet à tout moment de restaurer le jeu de données initial (clients éligibles et inéligibles, véhicules loués/disponibles, retards pour tester les pénalités) en un seul clic !

---

## 7. Auteur & Validation

- **Étudiant :** Yassine Chmissi
- **Classe :** LIM3 B/C — SESAME
- **Enseignant :** Karim Ben Romdhane
- **Année universitaire :** 2026-2027
