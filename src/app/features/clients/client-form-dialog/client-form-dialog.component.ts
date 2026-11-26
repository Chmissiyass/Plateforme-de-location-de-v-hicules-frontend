import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Client, CategorieClient } from '../../../core/models/client.model';
import { ClientService } from '../../../core/services/client.service';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-client-form-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <h2 mat-dialog-title>
      <mat-icon color="primary">{{ data?.client ? 'edit' : 'person_add' }}</mat-icon>
      {{ data?.client ? 'Modifier le Client #' + data.client.id : 'Nouveau Client' }}
    </h2>

    <mat-dialog-content>
      <form [formGroup]="clientForm" class="dialog-form">
        <div class="row">
          <mat-form-field appearance="outline">
            <mat-label>Numéro CIN</mat-label>
            <input matInput formControlName="cin" placeholder="Ex: 09876543" />
            <mat-icon matSuffix>badge</mat-icon>
            @if (clientForm.get('cin')?.hasError('required')) {
              <mat-error>Le CIN est obligatoire.</mat-error>
            }
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Catégorie</mat-label>
            <mat-select formControlName="categorieClient">
              <mat-option value="STANDARD">Standard</mat-option>
              <mat-option value="FIDELE">Fidèle (-5%)</mat-option>
              <mat-option value="VIP">VIP (-10%)</mat-option>
            </mat-select>
          </mat-form-field>
        </div>

        <div class="row">
          <mat-form-field appearance="outline">
            <mat-label>Prénom</mat-label>
            <input matInput formControlName="prenom" />
            <mat-icon matSuffix>person</mat-icon>
            @if (clientForm.get('prenom')?.hasError('required')) {
              <mat-error>Le prénom est obligatoire.</mat-error>
            }
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Nom</mat-label>
            <input matInput formControlName="nom" />
            <mat-icon matSuffix>person_outline</mat-icon>
            @if (clientForm.get('nom')?.hasError('required')) {
              <mat-error>Le nom est obligatoire.</mat-error>
            }
          </mat-form-field>
        </div>

        <div class="row">
          <mat-form-field appearance="outline">
            <mat-label>Date de naissance</mat-label>
            <input matInput type="date" formControlName="dateNaissance" />
            @if (clientForm.get('dateNaissance')?.hasError('required')) {
              <mat-error>La date de naissance est obligatoire.</mat-error>
            }
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Numéro de téléphone</mat-label>
            <input matInput formControlName="telephone" placeholder="+216 ..." />
            <mat-icon matSuffix>phone</mat-icon>
            @if (clientForm.get('telephone')?.hasError('required')) {
              <mat-error>Le téléphone est obligatoire.</mat-error>
            }
          </mat-form-field>
        </div>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Adresse e-mail</mat-label>
          <input matInput type="email" formControlName="email" placeholder="client@domaine.com" />
          <mat-icon matSuffix>email</mat-icon>
          @if (clientForm.get('email')?.hasError('required') || clientForm.get('email')?.hasError('email')) {
            <mat-error>Veuillez saisir une adresse email valide.</mat-error>
          }
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Adresse postale</mat-label>
          <input matInput formControlName="adresse" placeholder="Rue, Ville..." />
          <mat-icon matSuffix>home</mat-icon>
          @if (clientForm.get('adresse')?.hasError('required')) {
            <mat-error>L'adresse est obligatoire.</mat-error>
          }
        </mat-form-field>

        <div class="row">
          <mat-form-field appearance="outline">
            <mat-label>Numéro de permis de conduire</mat-label>
            <input matInput formControlName="numeroPermis" placeholder="TN-XX-XXXXX" />
            <mat-icon matSuffix>credit_card</mat-icon>
            @if (clientForm.get('numeroPermis')?.hasError('required')) {
              <mat-error>Le numéro de permis est obligatoire.</mat-error>
            }
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Date d'expiration du permis</mat-label>
            <input matInput type="date" formControlName="dateExpirationPermis" />
            @if (clientForm.get('dateExpirationPermis')?.hasError('required')) {
              <mat-error>La date d'expiration est requise.</mat-error>
            }
          </mat-form-field>
        </div>
      </form>
    </mat-dialog-content>

    <mat-dialog-actions align="end">
      <button mat-button (click)="dialogRef.close()">Annuler</button>
      <button mat-flat-button color="primary" [disabled]="clientForm.invalid || isSubmitting" (click)="save()">
        {{ data?.client ? 'Enregistrer' : 'Créer le client' }}
      </button>
    </mat-dialog-actions>
  `,
  styles: [`
    .dialog-form {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding-top: 8px;
      min-width: 520px;
    }
    .row {
      display: flex;
      gap: 14px;
      mat-form-field { flex: 1; }
    }
    .full-width {
      width: 100%;
    }
    h2 {
      display: flex;
      align-items: center;
      gap: 8px;
    }
  `]
})
export class ClientFormDialogComponent implements OnInit {
  dialogRef = inject(MatDialogRef<ClientFormDialogComponent>);
  data = inject<{ client?: Client }>(MAT_DIALOG_DATA);
  private fb = inject(FormBuilder);
  private clientService = inject(ClientService);
  private notify = inject(NotificationService);

  clientForm!: FormGroup;
  isSubmitting = false;

  ngOnInit(): void {
    this.clientForm = this.fb.group({
      cin: [this.data?.client?.cin || '', [Validators.required]],
      nom: [this.data?.client?.nom || '', [Validators.required]],
      prenom: [this.data?.client?.prenom || '', [Validators.required]],
      dateNaissance: [this.data?.client?.dateNaissance || '1998-01-01', [Validators.required]],
      email: [this.data?.client?.email || '', [Validators.required, Validators.email]],
      telephone: [this.data?.client?.telephone || '', [Validators.required]],
      adresse: [this.data?.client?.adresse || '', [Validators.required]],
      numeroPermis: [this.data?.client?.numeroPermis || '', [Validators.required]],
      dateExpirationPermis: [this.data?.client?.dateExpirationPermis || '2028-01-01', [Validators.required]],
      categorieClient: [this.data?.client?.categorieClient || 'STANDARD', [Validators.required]]
    });
  }

  save(): void {
    if (this.clientForm.invalid) return;

    this.isSubmitting = true;
    const val = this.clientForm.value;

    if (this.data?.client) {
      this.clientService.updateClient(this.data.client.id, val).subscribe({
        next: () => {
          this.notify.success('Informations client mises à jour avec succès.');
          this.dialogRef.close(true);
        },
        error: (err) => {
          this.isSubmitting = false;
          this.notify.error(err.message || 'Erreur lors de la modification.');
        }
      });
    } else {
      this.clientService.createClient(val).subscribe({
        next: () => {
          this.notify.success('Nouveau client enregistré avec succès.');
          this.dialogRef.close(true);
        },
        error: (err) => {
          this.isSubmitting = false;
          this.notify.error(err.message || 'Erreur lors de la création.');
        }
      });
    }
  }
}
