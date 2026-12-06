import DashboardService from '../services/dashboard-service';
import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CanvasJSAngularChartsModule } from '@canvasjs/angular-charts';

@Component({
  selector: 'chart',
  template: `
    <div class="card card-border bg-base-100 min-w-full h-full">
      <div class="card-body">
        <h2 class="card-title">Temperature chart</h2>
        <div class="overflow-x-auto h-full overflow-visible">
          <canvasjs-chart
            [options]="chartOptions()"
            [styles]="{ width: '100%', height: '100%', overflow: 'visible' }"
          ></canvasjs-chart>
        </div>
      </div>
    </div>
  `,
  styleUrl: '../app.css',
  imports: [CommonModule, CanvasJSAngularChartsModule],
})
export default class Chart {
  dashService = inject(DashboardService);

  activeTheme =
    document.documentElement.getAttribute('data-theme') ||
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  chartOptions = computed(() => ({
    zoomEnabled: true,
    theme: this.activeTheme == 'dark' ? 'dark2' : 'light2',
    data: [
      {
        type: 'area',
        dataPoints: this.dashService.tempHistory().map((n) => ({ y: n })),
      },
    ],
  }));
}
