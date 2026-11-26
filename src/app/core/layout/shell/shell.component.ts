import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatBadgeModule } from '@angular/material/badge';
import { DataStoreService } from '../../services/data-store.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatSidenavModule,
    MatIconModule,
    MatButtonModule,
    MatTooltipModule,
    MatBadgeModule
  ],
  templateUrl: './shell.component.html',
  styleUrls: ['./shell.component.scss']
})
export class ShellComponent {
  private store = inject(DataStoreService);
  private notify = inject(NotificationService);

  readonly totalVehicules = computed(() => this.store.vehicules().length);
  readonly totalClients = computed(() => this.store.clients().length);
  readonly totalLocations = computed(() => this.store.locations().length);

  resetDemoData(): void {
    if (confirm('Voulez-vous réinitialiser toutes les données de test à leur état initial ?')) {
      this.store.resetToDefault();
      this.notify.success('Données de démonstration réinitialisées avec succès.');
    }
  }
}
