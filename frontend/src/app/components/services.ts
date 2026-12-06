import { Component, inject, signal } from '@angular/core';
import DashboardService from '../services/dashboard-service';
import ServiceCard from './service-card';

@Component({
  selector: 'services',
  template: `
    <div class="flex flex-row flex-wrap gap-3 w-full">
      @for (service of servicesList()(); track service.name) {
        <service-card [service]="service" />
      }
    </div>
  `,
  styleUrl: '../app.css',
  imports: [ServiceCard],
})
export default class Services {
  dashService = inject(DashboardService);
  servicesList = signal(this.dashService.servicesList);
}
