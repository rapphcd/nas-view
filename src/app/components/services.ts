import { Component, inject, signal } from '@angular/core';
import DashboardService from '../services/dashboard-service';

@Component({
  selector: 'services',
  template: `
    <div class="flex flex-wrap gap-4">
      @for (service of servicesList(); track service.name) {
        <div class="card bg-base-100 w-50 h-75 shadow-sm">
          <figure>
            <img src="{{ service.logo }}" alt="Shoes" />
          </figure>
          <div class="card-body">
            <h2 class="card-title">{{service.name}}</h2>
            <p>
              {{service.desc}}
            </p>
            <div class="card-actions justify-end">
              <button class="btn btn-primary">Buy Now</button>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styleUrl: '../app.css',
})
export default class Services {
  dashService = inject(DashboardService);
  servicesList = signal(this.dashService.servicesList);
}
