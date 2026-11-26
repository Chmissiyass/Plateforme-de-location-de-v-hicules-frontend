import { Component, inject, OnInit, Input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { LocationService } from '../../../core/services/location.service';
import { NotificationService } from '../../../core/services/notification.service';
import { Location } from '../../../core/models/location.model';

@Component({
  selector: 'app-location-return',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './location-return.component.html',
  styleUrls: ['./location-return.component.scss']
})
export class LocationReturnComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private fb = inject(FormBuilder);
  private locationService = inject(LocationService);
  private notify = inject(NotificationService);

  @Input() id?: string;

  returnForm!: FormGroup;
  isSubmitting = false;
  todayDate = new Date();

  // Calculated preview values
  kmParcourusCalc = 0;
  lateDaysCalc = 0;
  penaltyCalc = 0;

  location = computed(() => {
    const locId = Number(this.id || this.route.snapshot.paramMap.get('id'));
    return this.locationService.enrichedLocations().find(l => l.id === locId);
  });

  ngOnInit(): void {
    if (!this.id) {
      this.id = this.route.snapshot.paramMap.get('id') || undefined;
    }

    const todayStr = new Date().toISOString().substring(0, 10);
    const loc = this.location();

    const initialKm = loc ? (loc.kmRetour || loc.kmDepart + 350) : 0;
    const initialDate = loc?.dateRetourEffectif || todayStr;

    this.returnForm = this.fb.group({
      dateRetourEffectif: [initialDate, [Validators.required]],
      kmRetour: [initialKm, [Validators.required, Validators.min(loc?.kmDepart || 0)]]
    });

    this.onValuesChange();
  }

  onValuesChange(): void {
    const loc = this.location();
    if (!loc) return;

    const km = this.returnForm?.get('kmRetour')?.value || loc.kmDepart;
    this.kmParcourusCalc = Math.max(0, km - loc.kmDepart);

    const actualDateStr = this.returnForm?.get('dateRetourEffectif')?.value || new Date().toISOString().substring(0, 10);
    const plannedDate = new Date(loc.dateFinPrevue).getTime();
    const actualDate = new Date(actualDateStr).getTime();

    if (actualDate > plannedDate) {
      this.lateDaysCalc = Math.ceil((actualDate - plannedDate) / (1000 * 60 * 60 * 24));
      this.penaltyCalc = Math.round(this.lateDaysCalc * 1.5 * loc.prixJournalierApplique * 100) / 100;
    } else {
      this.lateDaysCalc = 0;
      this.penaltyCalc = 0;
    }
  }

  submitReturn(): void {
    if (this.returnForm.invalid || !this.id) return;

    const loc = this.location();
    if (!loc) return;

    this.isSubmitting = true;
    const req = {
      kmRetour: this.returnForm.get('kmRetour')?.value,
      dateRetourEffectif: this.returnForm.get('dateRetourEffectif')?.value
    };

    this.locationService.returnRental(+this.id, req).subscribe({
      next: (res) => {
        this.notify.success(`Retour du véhicule validé ! Reçu #FAC-${loc.id} prêt à l'impression.`);
        this.isSubmitting = false;
      },
      error: (err) => {
        this.isSubmitting = false;
        this.notify.error(err.message || 'Erreur lors de la validation du retour.');
      }
    });
  }

  printReceipt(): void {
    window.print();
  }
}
