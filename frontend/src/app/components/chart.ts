import DashboardService from '../services/dashboard-service';
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CanvasJSAngularChartsModule } from '@canvasjs/angular-charts';
import themeOrder from 'daisyui/functions/themeOrder';

@Component({
  selector: 'chart',
  template: `
    <div class="card card-border bg-base-100 min-w-full h-full">
      <div class="card-body">
        <h2 class="card-title">Temerature chart</h2>
        <div class="overflow-x-auto h-full">
          <canvasjs-chart
            [options]="chartOptions"
            [styles]="{ width: '100%', height: '100%' }"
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
  generateRandomData = () => {
    var y = 1000,
      dps = [];
    for (var i = 0; i < 1000; i++) {
      y += Math.ceil(Math.random() * 10 - 5);
      dps.push({ y: y });
    }
    return dps;
  };
  chartOptions = {
    zoomEnabled: true,
    theme: this.activeTheme == "dark" ? "dark2" : "light2",
    data: [
      {
        type: 'area',
        dataPoints: this.generateRandomData(),
      },
    ],
  };
}
