import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDividerModule } from '@angular/material/divider';
import { Vehicule, StatutVehicule, Carburant } from '../../../core/models/vehicule.model';
import { VehiculeService } from '../../../core/services/vehicule.service';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-vehicule-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatPaginatorModule,
    MatTooltipModule,
    MatDividerModule
  ],
  templateUrl: './vehicule-list.component.html',
  styleUrls: ['./vehicule-list.component.scss']
})
export class VehiculeListComponent {
  private vehiculeService = inject(VehiculeService);
  private notify = inject(NotificationService);

  readonly allVehicules = this.vehiculeService.vehicules;

  // Filter models
  searchQuery = '';
  selectedCarburant: Carburant | '' = '';
  selectedStatut: StatutVehicule | '' = '';
  sortBy: 'prix_asc' | 'prix_desc' | 'marque' | 'annee' = 'annee';

  // Pagination
  pageSize = 6;
  pageIndex = 0;

  // Filtered and sorted computed list
  readonly filteredVehicules = computed(() => {
    let list = [...this.allVehicules()];

    // Search query
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase().trim();
      list = list.filter(v =>
        v.marque.toLowerCase().includes(q) ||
        v.modele.toLowerCase().includes(q) ||
        v.immatriculation.toLowerCase().includes(q)
      );
    }

    // Carburant
    if (this.selectedCarburant) {
      list = list.filter(v => v.carburant === this.selectedCarburant);
    }

    // Statut
    if (this.selectedStatut) {
      list = list.filter(v => v.statut === this.selectedStatut);
    }

    // Sorting
    list.sort((a, b) => {
      switch (this.sortBy) {
        case 'prix_asc': return a.prixJournalier - b.prixJournalier;
        case 'prix_desc': return b.prixJournalier - a.prixJournalier;
        case 'marque': return a.marque.localeCompare(b.marque);
        case 'annee': return b.annee - a.annee;
        default: return 0;
      }
    });

    return list;
  });

  // Current page items
  readonly paginatedVehicules = computed(() => {
    const list = this.filteredVehicules();
    const start = this.pageIndex * this.pageSize;
    return list.slice(start, start + this.pageSize);
  });

  applyFilters(): void {
    this.pageIndex = 0;
  }

  resetFilters(): void {
    this.searchQuery = '';
    this.selectedCarburant = '';
    this.selectedStatut = '';
    this.sortBy = 'annee';
    this.pageIndex = 0;
  }

  onPageChange(event: PageEvent): void {
    this.pageSize = event.pageSize;
    this.pageIndex = event.pageIndex;
  }

  changeStatus(v: Vehicule, newStatut: StatutVehicule): void {
    this.vehiculeService.updateStatut(v.id, newStatut).subscribe({
      next: () => {
        this.notify.success(`Statut de ${v.immatriculation} mis à jour en ${newStatut}.`);
      },
      error: (err) => {
        this.notify.error(err.message || 'Erreur lors du changement de statut.');
      }
    });
  }

  deleteVehicule(v: Vehicule): void {
    if (v.statut === 'LOUE') {
      this.notify.error('Suppression refusée : Ce véhicule est actuellement en cours de location.');
      return;
    }

    if (confirm(`Confirmez-vous la suppression du véhicule ${v.marque} ${v.modele} (${v.immatriculation}) ?`)) {
      this.vehiculeService.deleteVehicule(v.id).subscribe({
        next: () => {
          this.notify.success('Véhicule supprimé avec succès.');
        },
        error: (err) => {
          this.notify.error(err.message || 'Erreur lors de la suppression.');
        }
      });
    }
  }

  onImgError(event: any): void {
    event.target.src = 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80';
  }
}
