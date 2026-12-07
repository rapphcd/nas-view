import { Component, inject, signal } from '@angular/core';
import Stats from './stats';
import ThemeSwitcher from './theme-switcher';
import DashboardService from '../services/dashboard-service';
import Services from './services';
import Uptime from './uptime';
import Sysinfos from './sysinfos';
import Chart from './chart';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { API_URL } from '../utils/environement';

@Component({
  selector: 'dashboard',
  template: `
    <div class="h-screen w-full bg-base-200">
      <div class="w-full h-18 bg-base-100 flex justify-between items-center px-4 shadow">
        <div class="flex justify-center items-center gap-2 h-full">
          <img src="nasview.webp" alt="" class="h-15" />
          <h1>
            NAS-view: <strong>{{ nasName()() }}</strong>
          </h1>
        </div>
        <div class="flex gap-5 items-center">
          <div>
            <div class="inline-grid *:[grid-area:1/1]">
              <div
                class="status {{ nasStatus()() ? 'status-success' : 'status-error' }} animate-ping"
              ></div>
              <div class="status {{ nasStatus()() ? 'status-success' : 'status-error' }}"></div>
            </div>
            NAS is {{ nasStatus()() ? 'up' : 'down' }}
          </div>
          <theme-switcher></theme-switcher>
          <button class="btn btn-error" (click)="logout()">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-log-out preview-icon"
            >
              <path d="m16 17 5-5-5-5" />
              <path d="M21 12H9" />
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            </svg>
          </button>
          <div class="flex flex-col justify-center items-end font-bold">
            @for (date of date()().split(', '); track date) {
              <h2>{{ date }}</h2>
            }
          </div>
        </div>
      </div>

      <div class="flex flex-col gap-4 p-4">
        <div class="flex w-full h-full gap-4">
          <div class="flex flex-col gap-3 h-90">
            <stats></stats>
            <uptime></uptime>
          </div>

          <chart class="grow"></chart>

          <sys-infos />
        </div>

        <div class="flex flex-col gap-3">
          <h2 class="card-title mb-1">Services ({{ secondsAgo()() }} seconds ago)</h2>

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
  secondsAgo = signal(this.dashService.secondsAgo);
  httpClient = inject(HttpClient);
  private router = inject(Router);

  logout = () => {
    this.httpClient.post(`${API_URL}/logout`, {}, { withCredentials: true }).subscribe({
      next: (data) => {
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error(err);
        this.router.navigate(['/login']);
      },
    });
  };
}
