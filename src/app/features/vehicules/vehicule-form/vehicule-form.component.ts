import { Component, inject, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { VehiculeService } from '../../../core/services/vehicule.service';
import { NotificationService } from '../../../core/services/notification.service';
import { Vehicule } from '../../../core/models/vehicule.model';

@Component({
  selector: 'app-vehicule-form',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './vehicule-form.component.html',
  styleUrls: ['./vehicule-form.component.scss']
})
export class VehiculeFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private vehiculeService = inject(VehiculeService);
  private notify = inject(NotificationService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  @Input() id?: string;

  isEditMode = false;
  isSubmitting = false;
  currentYear = new Date().getFullYear();

  vehiculeForm!: FormGroup;

  ngOnInit(): void {
    const routeId = this.id || this.route.snapshot.paramMap.get('id');
    if (routeId) {
      this.isEditMode = true;
      this.id = routeId;
    }

    this.initForm();

    if (this.isEditMode && this.id) {
      this.loadVehiculeData(+this.id);
    }
  }

  private initForm(): void {
    this.vehiculeForm = this.fb.group({
      immatriculation: ['', [Validators.required, Validators.minLength(4)]],
      marque: ['', [Validators.required]],
      modele: ['', [Validators.required]],
      annee: [this.currentYear, [Validators.required, Validators.min(2000), Validators.max(this.currentYear)]],
      couleur: ['', [Validators.required]],
      carburant: ['ESSENCE', [Validators.required]],
      boite: ['MANUELLE', [Validators.required]],
      nbPlaces: [5, [Validators.required, Validators.min(2), Validators.max(9)]],
      kilometrage: [0, [Validators.required, Validators.min(0)]],
      prixJournalier: [80, [Validators.required, Validators.min(1)]],
      statut: ['DISPONIBLE', [Validators.required]],
      imageUrl: ['https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80', [Validators.required]]
    });
  }

  private loadVehiculeData(id: number): void {
    this.vehiculeService.getVehiculeById(id).subscribe({
      next: (v) => {
        this.vehiculeForm.patchValue(v);
      },
      error: (err) => {
        this.notify.error('Impossible de charger le véhicule spécifié.');
        this.router.navigate(['/vehicules']);
      }
    });
  }

  onSubmit(): void {
    if (this.vehiculeForm.invalid) {
      this.vehiculeForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    const formValue = this.vehiculeForm.value;

    if (this.isEditMode && this.id) {
      this.vehiculeService.updateVehicule(+this.id, formValue).subscribe({
        next: () => {
          this.notify.success('Véhicule mis à jour avec succès.');
          this.router.navigate(['/vehicules']);
        },
        error: (err) => {
          this.isSubmitting = false;
          this.notify.error(err.message || 'Erreur lors de la mise à jour.');
        }
      });
    } else {
      this.vehiculeService.createVehicule(formValue).subscribe({
        next: () => {
          this.notify.success('Nouveau véhicule ajouté au parc avec succès.');
          this.router.navigate(['/vehicules']);
        },
        error: (err) => {
          this.isSubmitting = false;
          this.notify.error(err.message || 'Erreur lors de la création du véhicule.');
        }
      });
    }
  }

  onPreviewError(event: any): void {
    event.target.src = 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80';
  }
}
