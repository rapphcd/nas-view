import { Component, inject, signal } from '@angular/core';
import DashboardService from '../services/dashboard-service';
import { formatUptime } from '../utils/uptime.js';

@Component({
  selector: 'uptime',
  template: `
    <div class="stats shadow bg-base-100 w-full h-full">
      @for (met of formatUptime(uptime()()); track met.met) {
        <div class="stat">
          <div class="stat-value">{{ met.val }}</div>
          <div class="stat-desc">{{ met.met }}</div>
        </div>
      }
    </div>
  `,
})
export default class Uptime {
  dashService = inject(DashboardService);
  uptime = signal(this.dashService.uptime);
  protected readonly formatUptime = formatUptime;
}
