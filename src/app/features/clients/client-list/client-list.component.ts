import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { Client } from '../../../core/models/client.model';
import { ClientService } from '../../../core/services/client.service';
import { NotificationService } from '../../../core/services/notification.service';
import { ClientFormDialogComponent } from '../client-form-dialog/client-form-dialog.component';

@Component({
  selector: 'app-client-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule,
    MatDialogModule
  ],
  templateUrl: './client-list.component.html',
  styleUrls: ['./client-list.component.scss']
})
export class ClientListComponent {
  private clientService = inject(ClientService);
  private notify = inject(NotificationService);
  private dialog = inject(MatDialog);

  readonly allClients = this.clientService.clients;

  displayedColumns: string[] = ['client', 'contact', 'permis', 'categorie', 'inscription', 'actions'];
  searchQuery = '';
  pageSize = 5;
  pageIndex = 0;

  readonly filteredClients = computed(() => {
    let list = this.allClients();
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase().trim();
      list = list.filter(c =>
        c.nom.toLowerCase().includes(q) ||
        c.prenom.toLowerCase().includes(q) ||
        c.cin.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.numeroPermis.toLowerCase().includes(q)
      );
    }
    return list;
  });

  readonly paginatedClients = computed(() => {
    const list = this.filteredClients();
    const start = this.pageIndex * this.pageSize;
    return list.slice(start, start + this.pageSize);
  });

  applySearch(): void {
    this.pageIndex = 0;
  }

  onPageChange(e: PageEvent): void {
    this.pageSize = e.pageSize;
    this.pageIndex = e.pageIndex;
  }

  isLicenseExpired(dateStr: string): boolean {
    const expiry = new Date(dateStr).getTime();
    return expiry < Date.now();
  }

  openClientForm(client?: Client): void {
    const ref = this.dialog.open(ClientFormDialogComponent, {
      width: '600px',
      data: { client }
    });

    ref.afterClosed().subscribe(saved => {
      if (saved) {
        this.pageIndex = 0;
      }
    });
  }

  deleteClient(c: Client): void {
    if (confirm(`Confirmez-vous la suppression du client ${c.prenom} ${c.nom} (${c.cin}) ?`)) {
      this.clientService.deleteClient(c.id).subscribe({
        next: () => {
          this.notify.success('Client supprimé avec succès.');
        },
        error: (err) => {
          this.notify.error(err.message || 'Impossible de supprimer ce client.');
        }
      });
    }
  }
}
