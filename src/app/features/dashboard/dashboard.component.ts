import { Component, inject, computed, ElementRef, ViewChild, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Chart, registerables } from 'chart.js';
import { DashboardService } from '../../core/services/dashboard.service';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatIconModule,
    MatButtonModule,
    MatTooltipModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements AfterViewInit, OnDestroy {
  private dashboardService = inject(DashboardService);

  readonly stats = this.dashboardService.stats;

  @ViewChild('statusChartCanvas') statusCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('revenueChartCanvas') revenueCanvas!: ElementRef<HTMLCanvasElement>;

  private statusChart?: Chart;
  private revenueChart?: Chart;

  ngAfterViewInit(): void {
    this.initCharts();
  }

  private initCharts(): void {
    const s = this.stats();
    if (!s) return;

    // 1. Status Doughnut Chart
    if (this.statusCanvas?.nativeElement) {
      this.statusChart = new Chart(this.statusCanvas.nativeElement, {
        type: 'doughnut',
        data: {
          labels: ['Disponibles', 'Loués', 'En maintenance'],
          datasets: [{
            data: [s.vehiculesDisponibles, s.vehiculesLoues, s.vehiculesMaintenance],
            backgroundColor: ['#15803d', '#0f766e', '#dc2626'],
            borderWidth: 2,
            borderColor: '#ffffff',
            hoverOffset: 4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'bottom',
              labels: {
                boxWidth: 12,
                font: { family: 'Plus Jakarta Sans', size: 12 }
              }
            }
          },
          cutout: '65%'
        }
      });
    }

    // 2. Revenue Evolution Bar Chart
    if (this.revenueCanvas?.nativeElement) {
      const labels = s.monthlyRevenue.map(m => m.mois);
      const revenues = s.monthlyRevenue.map(m => m.ca);
      const rentals = s.monthlyRevenue.map(m => m.locations);

      this.revenueChart = new Chart(this.revenueCanvas.nativeElement, {
        type: 'bar',
        data: {
          labels,
          datasets: [
            {
              label: 'Chiffre d’affaires (DT)',
              data: revenues,
              backgroundColor: 'rgba(21, 128, 61, 0.85)',
              borderRadius: 6,
              yAxisID: 'y'
            },
            {
              label: 'Nombre de locations',
              data: rentals,
              type: 'line',
              borderColor: '#d97706',
              backgroundColor: '#d97706',
              tension: 0.3,
              pointRadius: 4,
              yAxisID: 'y1'
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: {
            mode: 'index',
            intersect: false
          },
          scales: {
            y: {
              type: 'linear',
              display: true,
              position: 'left',
              title: { display: true, text: 'Revenus (DT)' }
            },
            y1: {
              type: 'linear',
              display: true,
              position: 'right',
              grid: { drawOnChartArea: false },
              title: { display: true, text: 'Locations' }
            }
          },
          plugins: {
            legend: {
              position: 'top',
              labels: { boxWidth: 12, font: { family: 'Plus Jakarta Sans', size: 12 } }
            }
          }
        }
      });
    }
  }

  ngOnDestroy(): void {
    this.statusChart?.destroy();
    this.revenueChart?.destroy();
  }
}
