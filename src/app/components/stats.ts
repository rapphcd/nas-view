import { Component, inject, signal } from '@angular/core';
import DashboardService from '../services/dashboard-service';

@Component({
  selector: 'stats',
  template: `
    <div class="card bg-base-100 w-96 shadow-sm mt-5 ml-5">
      <div class="card-body">
        <h2 class="card-title">Metrics & Usage</h2>
        <div class="flex flex-col gap-4">
          <div class="stats shadow">
            @for (stat of statsList(); track stat.name) {
              <div class="stat">
                <div class="stat-title">{{ stat.name }}</div>
                <div class="stat-value">{{ stat.value }}</div>
                <div class="stat-desc">{{ stat.subtext }}</div>
              </div>
            }
          </div>
          <div>
            <h2>Uptime</h2>
            <h2 class="font-bold text-4xl">3j 8h 33m</h2>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrl: '../app.css',
})
export default class Stats {
  dashService = inject(DashboardService);
  statsList = signal(this.dashService.statsList);
}
