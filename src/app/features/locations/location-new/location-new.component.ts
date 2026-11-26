import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatStepperModule } from '@angular/material/stepper';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Client, ClientEligibility } from '../../../core/models/client.model';
import { Vehicule } from '../../../core/models/vehicule.model';
import { SimulationResult } from '../../../core/models/location.model';
import { ClientService } from '../../../core/services/client.service';
import { VehiculeService } from '../../../core/services/vehicule.service';
import { LocationService } from '../../../core/services/location.service';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-location-new',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    MatStepperModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './location-new.component.html',
  styleUrls: ['./location-new.component.scss']
})
export class LocationNewComponent implements OnInit {
  private fb = inject(FormBuilder);
  private clientService = inject(ClientService);
  private vehiculeService = inject(VehiculeService);
  private locationService = inject(LocationService);
  private notify = inject(NotificationService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  // Form Controls for Step Validations
  clientStepForm!: FormGroup;
  periodStepForm!: FormGroup;
  vehicleStepForm!: FormGroup;

  // Selected State
  clientSearch = '';
  selectedClient: Client | null = null;
  clientEligibility: ClientEligibility | null = null;

  todayStr = new Date().toISOString().substring(0, 10);
  calculatedDays = 0;

  selectedVehicule: Vehicule | null = null;
  availableVehicles = signal<Vehicule[]>([]);

  simulationResult: SimulationResult | null = null;
  isSubmitting = false;

  readonly allClients = this.clientService.clients;

  readonly filteredClients = computed(() => {
    let list = this.allClients();
    if (this.clientSearch.trim()) {
      const q = this.clientSearch.toLowerCase().trim();
      list = list.filter(c =>
        c.nom.toLowerCase().includes(q) ||
        c.prenom.toLowerCase().includes(q) ||
        c.cin.toLowerCase().includes(q)
      );
    }
    return list;
  });

  ngOnInit(): void {
    this.clientStepForm = this.fb.group({
      clientId: [null, [Validators.required]]
    });

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 3);
    const tomorrowStr = tomorrow.toISOString().substring(0, 10);

    this.periodStepForm = this.fb.group({
      dateDebut: [this.todayStr, [Validators.required]],
      dateFinPrevue: [tomorrowStr, [Validators.required]]
    });

    this.vehicleStepForm = this.fb.group({
      vehiculeId: [null, [Validators.required]]
    });

    this.onDateChange();

    // Check query params if preselected clientId or vehiculeId
    this.route.queryParams.subscribe(params => {
      if (params['clientId']) {
        const c = this.clientService.clients().find(item => item.id === +params['clientId']);
        if (c) this.onSelectClient(c);
      }
      if (params['vehiculeId']) {
        const v = this.vehiculeService.vehicules().find(item => item.id === +params['vehiculeId']);
        if (v && v.statut === 'DISPONIBLE') {
          this.selectedVehicule = v;
          this.vehicleStepForm.patchValue({ vehiculeId: v.id });
        }
      }
    });
  }

  onSelectClient(client: Client): void {
    this.selectedClient = client;
    this.clientService.checkEligibility(client.id).subscribe({
      next: (elig) => {
        this.clientEligibility = elig;
        if (elig.eligible) {
          this.clientStepForm.patchValue({ clientId: client.id });
        } else {
          this.clientStepForm.patchValue({ clientId: null });
        }
        this.runSimulation();
      }
    });
  }

  onDateChange(): void {
    const debut = this.periodStepForm.get('dateDebut')?.value;
    const fin = this.periodStepForm.get('dateFinPrevue')?.value;

    if (debut && fin) {
      const d1 = new Date(debut).getTime();
      const d2 = new Date(fin).getTime();
      this.calculatedDays = Math.max(0, Math.round((d2 - d1) / (1000 * 60 * 60 * 24)));

      if (this.calculatedDays > 0) {
        this.loadAvailableVehicles(debut, fin);
      }
    }
  }

  private loadAvailableVehicles(debut: string, fin: string): void {
    this.vehiculeService.getVehiculesDisponibles(debut, fin).subscribe({
      next: (vehs) => {
        this.availableVehicles.set(vehs);
        // If current selection is not available, reset it
        if (this.selectedVehicule && !vehs.some(v => v.id === this.selectedVehicule!.id)) {
          this.selectedVehicule = null;
          this.vehicleStepForm.patchValue({ vehiculeId: null });
        }
      }
    });
  }

  onSelectVehicle(vehicule: Vehicule): void {
    this.selectedVehicule = vehicule;
    this.vehicleStepForm.patchValue({ vehiculeId: vehicule.id });
    this.runSimulation();
  }

  onStepChange(event: any): void {
    if (event.selectedIndex === 3) {
      this.runSimulation();
    }
  }

  private runSimulation(): void {
    if (!this.selectedClient || !this.selectedVehicule) return;

    const req = {
      clientId: this.selectedClient.id,
      vehiculeId: this.selectedVehicule.id,
      dateDebut: this.periodStepForm.get('dateDebut')?.value,
      dateFinPrevue: this.periodStepForm.get('dateFinPrevue')?.value
    };

    this.locationService.simulatePrice(req).subscribe({
      next: (res) => {
        this.simulationResult = res;
      }
    });
  }

  confirmBooking(): void {
    if (!this.selectedClient || !this.selectedVehicule) return;

    this.isSubmitting = true;
    const data = {
      clientId: this.selectedClient.id,
      vehiculeId: this.selectedVehicule.id,
      dateDebut: this.periodStepForm.get('dateDebut')?.value,
      dateFinPrevue: this.periodStepForm.get('dateFinPrevue')?.value
    };

    this.locationService.createLocation(data).subscribe({
      next: (loc) => {
        this.notify.success(`Réservation #LOC-${loc.id} créée avec succès !`);
        this.router.navigate(['/locations']);
      },
      error: (err) => {
        this.isSubmitting = false;
        this.notify.error(err.message || 'Erreur lors de la création de la réservation.');
      }
    });
  }
}
