import { Component, inject, OnInit, Input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { ClientService } from '../../../core/services/client.service';
import { LocationService } from '../../../core/services/location.service';
import { NotificationService } from '../../../core/services/notification.service';
import { Client, ClientEligibility } from '../../../core/models/client.model';
import { ClientFormDialogComponent } from '../client-form-dialog/client-form-dialog.component';

@Component({
  selector: 'app-client-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatIconModule,
    MatButtonModule,
    MatDialogModule
  ],
  templateUrl: './client-detail.component.html',
  styleUrls: ['./client-detail.component.scss']
})
export class ClientDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private clientService = inject(ClientService);
  private locationService = inject(LocationService);
  private notify = inject(NotificationService);
  private dialog = inject(MatDialog);

  @Input() id?: string;

  client = computed(() => {
    const cid = Number(this.id || this.route.snapshot.paramMap.get('id'));
    return this.clientService.clients().find(c => c.id === cid);
  });

  eligibility = computed(() => {
    const c = this.client();
    if (!c) return null;
    return this.checkClientEligibility(c);
  });

  clientRentals = computed(() => {
    const c = this.client();
    if (!c) return [];
    return this.locationService.enrichedLocations().filter(l => l.clientId === c.id);
  });

  completedRentalsCount = computed(() => {
    return this.clientRentals().filter(l => l.statut === 'TERMINEE').length;
  });

  ngOnInit(): void {
    if (!this.id) {
      this.id = this.route.snapshot.paramMap.get('id') || undefined;
    }
  }

  private checkClientEligibility(client: Client): ClientEligibility {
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
      motif: eligible ? 'Toutes les conditions réglementaires sont remplies (âge et permis valides).' : motif.trim()
    };
  }

  editClient(): void {
    const current = this.client();
    if (!current) return;

    const ref = this.dialog.open(ClientFormDialogComponent, {
      width: '600px',
      data: { client: current }
    });

    ref.afterClosed().subscribe();
  }
}
