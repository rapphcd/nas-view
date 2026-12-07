import { Component, inject, signal } from '@angular/core';
import DashboardService from '../services/dashboard-service';
import ServiceCard from './service-card';
import { formatUptime } from '../utils/uptime.js';

@Component({
  selector: 'services',
  template: `
    <div class="flex flex-row flex-wrap gap-3 w-full">
      @for (service of servicesList()(); track service.name) {
        <service-card [service]="service" />
      } @empty {
        <div class="card bg-base-100 w-100 shadow-sm">
          <div class="card-body ">
            <div class="flex justify-between items-center">
              <div class="flex justify-start items-center gap-4">
                <div>
                  <h2 class="card-title">No service</h2>
                  <p>
                    There are no service running yet.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styleUrl: '../app.css',
  imports: [ServiceCard],
})
export default class Services {
  dashService = inject(DashboardService);
  servicesList = signal(this.dashService.servicesList);
  protected readonly formatUptime = formatUptime;
}
