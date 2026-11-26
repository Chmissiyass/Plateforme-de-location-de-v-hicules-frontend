import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Location, StatutLocation } from '../../../core/models/location.model';
import { LocationService } from '../../../core/services/location.service';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-location-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule
  ],
  templateUrl: './location-list.component.html',
  styleUrls: ['./location-list.component.scss']
})
export class LocationListComponent {
  private locationService = inject(LocationService);
  private notify = inject(NotificationService);

  readonly allLocations = this.locationService.enrichedLocations;

  displayedColumns: string[] = ['id', 'client', 'vehicule', 'periode', 'statut', 'montant', 'actions'];

  searchQuery = '';
  selectedStatus: StatutLocation | '' = '';
  pageSize = 5;
  pageIndex = 0;

  readonly filteredLocations = computed(() => {
    let list = this.allLocations();

    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase().trim();
      list = list.filter(l =>
        l.client?.nom.toLowerCase().includes(q) ||
        l.client?.prenom.toLowerCase().includes(q) ||
        l.client?.cin.toLowerCase().includes(q) ||
        l.vehicule?.marque.toLowerCase().includes(q) ||
        l.vehicule?.modele.toLowerCase().includes(q) ||
        l.vehicule?.immatriculation.toLowerCase().includes(q)
      );
    }

    if (this.selectedStatus) {
      list = list.filter(l => l.statut === this.selectedStatus);
    }

    return list;
  });

  readonly paginatedLocations = computed(() => {
    const list = this.filteredLocations();
    const start = this.pageIndex * this.pageSize;
    return list.slice(start, start + this.pageSize);
  });

  applyFilters(): void {
    this.pageIndex = 0;
  }

  onPageChange(e: PageEvent): void {
    this.pageSize = e.pageSize;
    this.pageIndex = e.pageIndex;
  }

  startRental(l: Location): void {
    if (confirm(`Confirmez-vous le départ du véhicule pour la réservation #LOC-${l.id} ? Le statut passera à EN_COURS et le véhicule à LOUE.`)) {
      this.locationService.startRental(l.id).subscribe({
        next: () => {
          this.notify.success(`Location #LOC-${l.id} démarrée avec succès. Clés remises au client.`);
        },
        error: (err) => {
          this.notify.error(err.message || 'Erreur lors du démarrage de la location.');
        }
      });
    }
  }

  cancelRental(l: Location): void {
    if (confirm(`Voulez-vous vraiment annuler la réservation #LOC-${l.id} ?`)) {
      this.locationService.cancelRental(l.id).subscribe({
        next: () => {
          this.notify.success(`Réservation #LOC-${l.id} annulée.`);
        },
        error: (err) => {
          this.notify.error(err.message || 'Erreur lors de l’annulation.');
        }
      });
    }
  }
}
