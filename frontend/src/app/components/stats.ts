import { Component, inject, signal } from '@angular/core';
import DashboardService from '../services/dashboard-service';

@Component({
  selector: 'stats',
  template: `
    <div class="stats shadow bg-base-100 w-full h-full">
      @for (stat of statsList()(); track stat.name) {
        <div class="stat w-35">
          <div class="stat-title">{{ stat.name }}</div>
          <div class="stat-value">{{ stat.value }}</div>
          <div class="stat-desc">{{ stat.subtext }}</div>
        </div>
      }
    </div>
  `,
  styleUrl: '../app.css',
})
export default class Stats {
  dashService = inject(DashboardService);
  statsList = signal(this.dashService.statsList);
}
