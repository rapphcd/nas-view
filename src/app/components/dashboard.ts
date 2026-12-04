import { Component, inject, signal } from '@angular/core';
import Stats from './stats';
import ThemeSwitcher from './theme-switcher';
import DashboardService from '../services/dashboard-service';
import Services from './services';
import Uptime from './uptime';
import Sysinfos from './sysinfos';
import Chart from './chart';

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
          <theme-switcher></theme-switcher>
          <div class="flex flex-col justify-center items-end font-bold">
            @for (date of date()().split(', '); track date) {
              <h2>{{ date }}</h2>
            }
          </div>
        </div>
      </div>

      <div class="flex flex-col gap-4 p-4">
        <div class="grid grid-cols-3 w-full h-full gap-4">
          <div class="flex flex-col gap-3 h-full">
            <stats></stats>
            <uptime></uptime>
            <button class="btn btn-error">Reboot</button>
          </div>

          <chart></chart>

          <sys-infos></sys-infos>
        </div>

        <div class="flex flex-col gap-3">
          <h2 class="card-title mb-1">Services</h2>

          <services></services>
        </div>
      </div>
    </div>
  `,
  imports: [Stats, ThemeSwitcher, Services, Uptime, Stats, Sysinfos, Chart],
  styleUrl: '../app.css',
  providers: [DashboardService],
})
export default class Dashboard {
  private readonly dashService = inject(DashboardService);
  nasStatus = signal(this.dashService.status);
  nasName = signal(this.dashService.nasName);
  date = signal(this.dashService.date);
}
