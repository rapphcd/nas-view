import { Component, DestroyRef, inject, signal } from '@angular/core';
import Stats from './stats';
import ThemeSwitcher from './theme-switcher';
import DashboardService from '../services/dashboard-service';
import Services from './services';

@Component({
  selector: 'dashboard',
  template: `
    <div class="h-screen w-full bg-base-200">
      <div class="w-full h-18 bg-base-100 flex justify-between items-center px-4 shadow">
        <div class="flex justify-center items-center gap-2 h-full">
          <img src="favicon.ico" alt="" class="h-5" />
          <h1>
            Nview: <strong>{{ nasName()() }}</strong>
          </h1>
        </div>

        <div class="flex gap-5 items-center">
          <div>
            <div class="inline-grid *:[grid-area:1/1]">
              <div
                class="status {{ nasStatus() ? 'status-success' : 'status-error' }} animate-ping"
              ></div>
              <div class="status {{ nasStatus() ? 'status-success' : 'status-error' }}"></div>
            </div>
            NAS is {{ nasStatus() ? 'up' : 'down' }}
          </div>
          <div class="flex flex-col justify-center items-center font-bold">
            @for (date of date().split(', '); track date) {
              <h2>{{ date }}</h2>
            }
          </div>
          <theme-switcher></theme-switcher>
        </div>
      </div>

      <div class="flex justify-between p-4 gap-4">
        <stats></stats>

        <services></services>
      </div>

      <button class="btn btn-error">Reboot</button>
    </div>
  `,
  imports: [Stats, ThemeSwitcher, Services],
  styleUrl: '../app.css',
  providers: [DashboardService],
})
export default class Dashboard {
  private readonly dashService = inject(DashboardService);
  nasStatus = signal(this.dashService.status);
  nasName = signal(this.dashService.nasName);
  date = signal(
    new Date()
      .toLocaleString()
      .split(' ')
      .filter((p, i) => i <= 1)
      .join(' '),
  );

  constructor() {
    const inter = setInterval(() => {
      this.date.set(
        new Date()
          .toLocaleString()
          .split(' ')
          .filter((p, i) => i <= 1)
          .join(' '),
      );
    }, 1000);

    inject(DestroyRef).onDestroy(() => clearInterval(inter));
  }
}
