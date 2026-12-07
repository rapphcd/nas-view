import { DestroyRef, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

type SysInfo = {
  os: string,
  cpu: string,
  mem: string,
  disks: { name: string, capacity: string}[],
  ips: string[]
}

type StatsList = { name: string; value: number; subtext: string }[]

export interface Service {
  name: string;
  source: 'pm2' | 'docker';
  status: string;
  cpu: number;
  memory: number;
  version?: string;
  uptime: number;
}

@Injectable({
  providedIn: 'root',
})
export default class DashboardService {
  status = signal(true);
  nasName = signal('My NAS');
  date = signal(
    new Date()
      .toLocaleString()
      .split(' ')
      .filter((p, i) => i <= 1)
      .join(' '),
  );
  uptime = signal(200000);
  httpClient = inject(HttpClient);

  systemInfos = signal<SysInfo>({
    os: '',
    cpu: '',
    mem: '',
    disks: [],
    ips: [],
  });

  statsList = signal<StatsList>([
    {
      name: 'Memory',
      value: 6,
      subtext: 'Gigabytes',
    },
    {
      name: 'CPU',
      value: 67,
      subtext: '%',
    },
    {
      name: 'Temp',
      value: 56,
      subtext: '°C',
    },
    {
      name: 'Storage',
      value: 34,
      subtext: '%',
    },
  ]);

  servicesList = signal<Service[]>([]);

  tempHistory = signal<number[]>([0, 0, 0]);

  private router = inject(Router);

  constructor() {
    const inter = setInterval(() => {
      this.date.set(
        new Date()
          .toLocaleString()
          .split(' ')
          .filter((p, i) => i <= 1)
          .join(' '),
      );

      this.uptime.update((p) => p + 1);

      this.httpClient.get('http://localhost:8080/resources', { withCredentials: true }).subscribe({
        next: (data) => {
          this.statsList.set(data as StatsList);
        },
        error: (err) => {
          this.status.set(false);
          if (err.status === 401) {
            this.router.navigate(["/login"]);
          }
          console.error(err);
        },
      });

      this.httpClient.get('http://localhost:8080/temp', { withCredentials: true }).subscribe({
        next: (data) => {
          this.tempHistory.update((p) => [...p.slice(-61), data as number]);
        },
        error: (err) => console.error(err),
      });
    }, 1000);

    this.httpClient.get('http://localhost:8080/resources', { withCredentials: true }).subscribe({
      next: (data) => {
        this.statsList.set(data as StatsList);
      },
      error: (err) => {
        this.status.set(false);
        if (err.status === 401) {
          this.router.navigate(['/login']);
        }
        console.error(err);
      },
    });

    this.httpClient.get('http://localhost:8080/temp', { withCredentials: true }).subscribe({
      next: (data) => {
        this.tempHistory.update((p) => [...p.slice(-61), data as number]);
      },
      error: (err) => console.error(err),
    });

    this.httpClient.get('http://localhost:8080/name', { withCredentials: true }).subscribe({
      next: (data) => this.nasName.set(data.toString()),
      error: (err) => console.error(err),
    });

    this.httpClient.get('http://localhost:8080/system', { withCredentials: true }).subscribe({
      next: (data) => {
        this.systemInfos.set(data as SysInfo);
      },
      error: (err) => console.error(err),
    });

    this.httpClient.get('http://localhost:8080/uptime', { withCredentials: true }).subscribe({
      next: (data) => {
        this.uptime.set(parseInt(data as string));
      },
      error: (err) => console.error(err),
    });

    this.httpClient.get('http://localhost:8080/services', { withCredentials: true }).subscribe({
      next: (data) => {
        this.servicesList.set(data as Service[]);
      },
      error: (err) => console.error(err),
    });

    inject(DestroyRef).onDestroy(() => clearInterval(inter));
  }
}
